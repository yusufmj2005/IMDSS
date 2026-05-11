from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
import uuid
from ..database import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="staff")
    created_at = Column(DateTime, server_default=func.now())
