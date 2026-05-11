from pydantic_settings import BaseSettings
from pathlib import Path
import os

class Settings(BaseSettings):
    APP_NAME: str = "Equipment Failure Tracker"
    GEMINI_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./data/tracker.db"
    COST_PER_HOUR_INR: float = 8350.0  # ₹8,350/hr downtime cost
    GEMINI_MODEL: str = "gemini-2.5-flash"
    
    class Config:
        env_file = os.path.join(Path(__file__).resolve().parent.parent, ".env")

settings = Settings()
