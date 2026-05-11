from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

# ── Failure schemas ─────────────────────────────────────
class FailureCreate(BaseModel):
    equipment_id: str
    equipment_type: str
    brand: str
    location: str
    install_date: Optional[str] = None
    last_maintenance_date: Optional[str] = None
    failure_date: str
    failure_type: str
    downtime_hours: float = Field(ge=0)
    action_taken: Optional[str] = None
    usage_hours_per_day: Optional[float] = Field(default=0, ge=0)

class FailureUpdate(BaseModel):
    equipment_id: Optional[str] = None
    equipment_type: Optional[str] = None
    brand: Optional[str] = None
    location: Optional[str] = None
    install_date: Optional[str] = None
    last_maintenance_date: Optional[str] = None
    failure_date: Optional[str] = None
    failure_type: Optional[str] = None
    downtime_hours: Optional[float] = Field(default=None, ge=0)
    action_taken: Optional[str] = None
    usage_hours_per_day: Optional[float] = Field(default=None, ge=0)

class FailureResponse(BaseModel):
    id: str
    equipment_id: str
    equipment_type: str
    brand: str
    location: str
    install_date: Optional[str] = None
    last_maintenance_date: Optional[str] = None
    failure_date: str
    failure_type: str
    downtime_hours: float
    action_taken: Optional[str] = None
    usage_hours_per_day: Optional[float] = 0
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# ── Stats schema ────────────────────────────────────────
class StatsResponse(BaseModel):
    total_failures: int
    total_downtime: float
    avg_downtime: float
    critical_count: int
    failure_types: dict
    equipment_types: dict
    locations: dict
    brands: dict

# ── Chat schemas ────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str
    history: list = []

class ChatResponse(BaseModel):
    success: bool
    reply: str
    error: Optional[str] = None

# ── Analysis schemas ────────────────────────────────────
class AnalysisResponse(BaseModel):
    success: bool
    analysis: Optional[str] = None
    model: Optional[str] = None
    error: Optional[str] = None

# ── Settings schemas ────────────────────────────────────
class ApiKeyRequest(BaseModel):
    api_key: str

class ApiKeyResponse(BaseModel):
    success: bool
    message: Optional[str] = None
    error: Optional[str] = None
    test_response: Optional[str] = None

class CustomOptionsResponse(BaseModel):
    equipment_types: list[str]
    brands: list[str]
    failure_types: list[str]
    actions_taken: list[str]

class AddCustomOptionRequest(BaseModel):
    category: str
    value: str
