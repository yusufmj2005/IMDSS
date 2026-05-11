"""Failures CRUD router."""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from ..database import get_db
from ..models.failure import Failure
from ..schemas.failure import FailureCreate, FailureUpdate, FailureResponse, StatsResponse
from ..services.stats_service import calculate_stats
from ..auth import get_current_user
from ..models.user import User
from ..models.audit import AuditLog
import uuid

router = APIRouter(prefix="/api/failures", tags=["failures"])

@router.get("", response_model=list[FailureResponse])
def list_failures(
    page: int = Query(1, ge=1),
    limit: int = Query(100, ge=1, le=500),
    equipment_type: Optional[str] = None,
    failure_type: Optional[str] = None,
    location: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Failure)
    if equipment_type:
        query = query.filter(Failure.equipment_type == equipment_type)
    if failure_type:
        query = query.filter(Failure.failure_type == failure_type)
    if location:
        query = query.filter(Failure.location == location)
    
    return query.order_by(Failure.created_at.desc()).offset((page - 1) * limit).limit(limit).all()

@router.post("", response_model=FailureResponse, status_code=201)
def create_failure(data: FailureCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failure = Failure(id=str(uuid.uuid4()), created_by_user_id=current_user.id, **data.model_dump())
    db.add(failure)
    
    audit_log = AuditLog(user_id=current_user.id, action="CREATE", target_type="Failure", target_id=failure.id)
    db.add(audit_log)
    
    db.commit()
    db.refresh(failure)
    return failure

@router.put("/{failure_id}", response_model=FailureResponse)
def update_failure(failure_id: str, data: FailureUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failure = db.query(Failure).filter(Failure.id == failure_id).first()
    if not failure:
        raise HTTPException(status_code=404, detail="Failure not found")
    
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(failure, key, value)
        
    audit_log = AuditLog(user_id=current_user.id, action="UPDATE", target_type="Failure", target_id=failure.id)
    db.add(audit_log)
    
    db.commit()
    db.refresh(failure)
    return failure

@router.delete("/{failure_id}")
def delete_failure(failure_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failure = db.query(Failure).filter(Failure.id == failure_id).first()
    if not failure:
        raise HTTPException(status_code=404, detail="Failure not found")
        
    audit_log = AuditLog(user_id=current_user.id, action="DELETE", target_type="Failure", target_id=failure.id)
    db.add(audit_log)
    
    db.delete(failure)
    db.commit()
    return {"success": True}

@router.get("/stats", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    failures = db.query(Failure).all()
    stats = calculate_stats(failures)
    return stats
