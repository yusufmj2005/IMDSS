import uvicorn
import os
import sys

def get_app_dir():
    app_name = "EquipmentFailureTracker"
    if sys.platform == "win32":
        base = os.environ.get("APPDATA", os.path.expanduser("~"))
    elif sys.platform == "darwin":
        base = os.path.expanduser("~/Library/Application Support")
    else:
        base = os.environ.get("XDG_DATA_HOME", os.path.expanduser("~/.local/share"))
    return os.path.join(base, app_name)

app_dir = get_app_dir()
os.makedirs(app_dir, exist_ok=True)
os.chdir(app_dir)

from app.main import app

if __name__ == "__main__":
    print(f"Starting backend from {app_dir}")
    uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")
