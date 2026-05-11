"""Equipment Failure Tracker — FastAPI Backend."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from .database import engine, Base
from .models import *  # This ensures all models are imported before create_all
from .routers import failures, analysis, settings, export, auth

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Equipment Failure Tracker API",
    description="Hospital equipment failure tracking with Gemini AI analysis",
    version="2.0.0"
)

# CORS — allow React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000", "http://127.0.0.1:5173", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Register routers
app.include_router(failures.router)
app.include_router(analysis.router)
app.include_router(settings.router)
app.include_router(export.router)
app.include_router(auth.router)

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "app": "Equipment Failure Tracker", "version": "2.0.0"}

# Serve React static files in production
frontend_build = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist"
if frontend_build.exists():
    app.mount("/", StaticFiles(directory=str(frontend_build), html=True), name="frontend")
