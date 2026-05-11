"""Settings router — API key, custom options, app config."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.failure import AppSettings, CustomOption
from ..schemas.failure import ApiKeyRequest, ApiKeyResponse, CustomOptionsResponse, AddCustomOptionRequest
from ..config import settings
from ..services import gemini_service
from ..auth import get_current_user
from ..models.user import User
from ..models.audit import AuditLog
import uuid, os

router = APIRouter(prefix="/api/settings", tags=["settings"])

DEFAULT_OPTIONS = {
    "equipment_types": ["Ventilator","CT Scanner","MRI Machine","Defibrillator","Ultrasound","X-Ray Machine","Patient Monitor","Infusion Pump","Anesthesia Machine","Dialysis Machine"],
    "brands": ["Philips","GE Healthcare","Siemens","Mindray","Drager","Medtronic","Nihon Kohden","Stryker","Baxter","Samsung Healthcare"],
    "failure_types": ["Power Failure","Software Error","Mechanical Failure","Sensor Malfunction","Display Issue","Connectivity Issue","Calibration Issue","Battery Failure","Motor Failure","Overheating"],
    "actions_taken": ["Repaired","Replaced Part","Software Update","Calibrated","Sent for Service","Replaced Unit","Emergency Repair","Preventive Maintenance","Decommissioned","Awaiting Parts"]
}

@router.post("/api-key", response_model=ApiKeyResponse)
async def save_api_key(request: ApiKeyRequest):
    key = request.api_key.strip()
    if not key:
        return ApiKeyResponse(success=False, error="API key cannot be empty")
    
    # Update in-memory and persist to .env
    settings.GEMINI_API_KEY = key
    _update_env_file("GEMINI_API_KEY", key)
    
    # Test the key
    result = await gemini_service.test_connection()
    if result["success"]:
        return ApiKeyResponse(success=True, message="API key saved and verified!", test_response=result.get("test_response"))
    else:
        return ApiKeyResponse(success=False, error=result.get("error", "Test failed"))

@router.post("/test-key", response_model=ApiKeyResponse)
async def test_api_key():
    result = await gemini_service.test_connection()
    if result["success"]:
        return ApiKeyResponse(success=True, message="Connected!", test_response=result.get("test_response"))
    else:
        return ApiKeyResponse(success=False, error=result.get("error"))

@router.get("/api-key/status")
async def check_api_key(current_user: User = Depends(get_current_user)):
    return {"has_key": bool(settings.GEMINI_API_KEY)}

@router.get("/custom-options", response_model=CustomOptionsResponse)
def get_custom_options(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    options = db.query(CustomOption).all()
    result = {k: list(v) for k, v in DEFAULT_OPTIONS.items()}
    
    for opt in options:
        if opt.category in result and opt.value not in result[opt.category]:
            result[opt.category].append(opt.value)
    
    return CustomOptionsResponse(**result)

@router.post("/custom-options")
def add_custom_option(request: AddCustomOptionRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    existing = db.query(CustomOption).filter(
        CustomOption.category == request.category,
        CustomOption.value == request.value
    ).first()
    
    if existing:
        return {"success": False, "error": "Option already exists"}
    
    opt = CustomOption(id=str(uuid.uuid4()), category=request.category, value=request.value)
    db.add(opt)
    
    audit_log = AuditLog(user_id=current_user.id, action="CREATE", target_type="CustomOption", target_id=opt.id)
    db.add(audit_log)
    
    db.commit()
    return {"success": True}

@router.delete("/custom-options/{option_id}")
def delete_custom_option(option_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    opt = db.query(CustomOption).filter(CustomOption.id == option_id).first()
    if opt:
        audit_log = AuditLog(user_id=current_user.id, action="DELETE", target_type="CustomOption", target_id=option_id)
        db.add(audit_log)
        db.delete(opt)
        db.commit()
    return {"success": True}

def _update_env_file(key: str, value: str):
    """Persist settings to .env file."""
    from pathlib import Path
    env_path = Path(__file__).resolve().parent.parent.parent / ".env"
    lines = []
    found = False
    
    if env_path.exists():
        with open(env_path, "r") as f:
            for line in f:
                if line.startswith(f"{key}="):
                    lines.append(f"{key}={value}\n")
                    found = True
                else:
                    lines.append(line)
    
    if not found:
        lines.append(f"{key}={value}\n")
    
    with open(env_path, "w") as f:
        f.writelines(lines)
