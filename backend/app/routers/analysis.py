"""Analysis and Chat router — Gemini AI endpoints."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.failure import Failure
from ..schemas.failure import AnalysisResponse, ChatRequest, ChatResponse
from ..services.stats_service import calculate_stats
from ..services import gemini_service
from ..auth import get_current_user
from ..models.user import User
from ..models.audit import AuditLog

router = APIRouter(prefix="/api", tags=["ai"])

@router.post("/analysis", response_model=AnalysisResponse)
async def run_analysis(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failures = db.query(Failure).all()
    if not failures:
        return AnalysisResponse(success=False, error="No failure data available")
    
    stats = calculate_stats(failures)
    result = await gemini_service.get_analysis(stats)
    
    audit_log = AuditLog(user_id=current_user.id, action="READ", target_type="Analysis", target_id="all")
    db.add(audit_log)
    db.commit()
    
    return AnalysisResponse(**result)

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failures = db.query(Failure).all()
    stats = calculate_stats(failures)
    result = await gemini_service.get_chat_response(request.message, stats, request.history)
    
    audit_log = AuditLog(user_id=current_user.id, action="CHAT", target_type="Chat", target_id="query")
    db.add(audit_log)
    db.commit()
    
    if result.get("success"):
        return ChatResponse(success=True, reply=result["reply"])
    else:
        return ChatResponse(success=False, reply="", error=result.get("error", "Unknown error"))
