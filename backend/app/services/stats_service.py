"""Statistics calculation service — single source of truth for stats."""

def calculate_stats(failures: list) -> dict:
    stats = {
        "total_failures": len(failures),
        "total_downtime": 0,
        "avg_downtime": 0,
        "critical_count": 0,
        "failure_types": {},
        "equipment_types": {},
        "locations": {},
        "brands": {}
    }

    for f in failures:
        dt = f.downtime_hours or 0
        stats["total_downtime"] += dt

        if dt > 24 or f.equipment_type in ("Ventilator", "Defibrillator"):
            stats["critical_count"] += 1

        stats["failure_types"][f.failure_type] = stats["failure_types"].get(f.failure_type, 0) + 1
        stats["equipment_types"][f.equipment_type] = stats["equipment_types"].get(f.equipment_type, 0) + 1
        stats["locations"][f.location] = stats["locations"].get(f.location, 0) + 1
        stats["brands"][f.brand] = stats["brands"].get(f.brand, 0) + 1

    stats["avg_downtime"] = stats["total_downtime"] / len(failures) if failures else 0

    # Sort by count descending
    for key in ("failure_types", "equipment_types", "locations", "brands"):
        stats[key] = dict(sorted(stats[key].items(), key=lambda x: x[1], reverse=True))

    return stats
