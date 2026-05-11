from sqlalchemy import Column, String, Float, DateTime, Text
from sqlalchemy.sql import func
import uuid
from ..database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Failure(Base):
    __tablename__ = "failures"

    id = Column(String, primary_key=True, default=generate_uuid)
    created_by_user_id = Column(String, nullable=True) # Optional initially
    equipment_id = Column(String, nullable=False, index=True)
    equipment_type = Column(String, nullable=False, index=True)
    brand = Column(String, nullable=False)
    location = Column(String, nullable=False, index=True)
    install_date = Column(String)
    last_maintenance_date = Column(String)
    failure_date = Column(String, nullable=False)
    failure_type = Column(String, nullable=False, index=True)
    downtime_hours = Column(Float, nullable=False, default=0)
    action_taken = Column(String)
    usage_hours_per_day = Column(Float, default=0)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

class AppSettings(Base):
    __tablename__ = "app_settings"

    key = Column(String, primary_key=True)
    value = Column(Text)

class CustomOption(Base):
    __tablename__ = "custom_options"

    id = Column(String, primary_key=True, default=generate_uuid)
    category = Column(String, nullable=False, index=True)  # equipment_types, brands, failure_types, actions_taken
    value = Column(String, nullable=False)
