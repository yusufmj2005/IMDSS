"""Export router — CSV download."""
from fastapi import APIRouter, Depends
from fastapi.responses import Response
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.failure import Failure
import io, csv
from datetime import datetime

router = APIRouter(prefix="/api/export", tags=["export"])

@router.get("/csv")
def export_csv(db: Session = Depends(get_db)):
    failures = db.query(Failure).order_by(Failure.created_at.desc()).all()
    
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Header
    writer.writerow([
        "Equipment ID", "Type", "Brand", "Location",
        "Install Date", "Last Maintenance", "Failure Date",
        "Failure Type", "Downtime (hrs)", "Action Taken",
        "Usage Hrs/Day", "Created At"
    ])
    
    # Data
    from datetime import timezone
    for f in failures:
        created_at_str = ""
        if f.created_at:
            # func.now() stores UTC time in the database. Convert it to the server's local time.
            created_utc = f.created_at.replace(tzinfo=timezone.utc)
            created_local = created_utc.astimezone()
            created_at_str = created_local.strftime("%Y-%m-%d %I:%M %p")

        writer.writerow([
            f.equipment_id, f.equipment_type, f.brand, f.location,
            f.install_date or "", f.last_maintenance_date or "", f.failure_date,
            f.failure_type, f.downtime_hours, f.action_taken or "",
            f.usage_hours_per_day or "", created_at_str
        ])
    
    output.seek(0)
    filename = f"failures_{datetime.now().strftime('%Y-%m-%d')}.csv"
    
    return Response(
        content=output.getvalue().encode("utf-8"),
        media_type="text/csv",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"'
        }
    )
