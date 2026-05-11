"""Gemini AI service — uses the modern google-genai SDK.

API key is managed server-side and never exposed to the client.
"""
import asyncio
from google import genai
from google.genai import types
from ..config import settings


MAX_RETRIES = 3


def _is_retryable(error_msg: str) -> bool:
    """Return True for transient errors worth retrying."""
    return "503" in error_msg or "UNAVAILABLE" in error_msg


def _friendly_error(error_msg: str) -> str:
    """Convert raw SDK error strings into user-friendly messages."""
    if "503" in error_msg or "UNAVAILABLE" in error_msg:
        return "The AI service is temporarily busy. Please try again in a few seconds."
    if "404" in error_msg or "NOT_FOUND" in error_msg:
        return "AI model configuration error. Please contact support."
    if "API_KEY" in error_msg.upper() or "401" in error_msg:
        return "Invalid API key. Please check your settings."
    return error_msg


def _get_client():
    """Return a genai Client configured with the current API key, or None."""
    if not settings.GEMINI_API_KEY:
        return None
    return genai.Client(api_key=settings.GEMINI_API_KEY)


# ── Connection test ─────────────────────────────────────────
async def test_connection() -> dict:
    try:
        client = _get_client()
        if not client:
            return {"success": False, "error": "No API key configured"}

        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents="Reply with just: OK",
        )
        return {"success": True, "test_response": response.text}

    except Exception as e:
        suggestion = (
            "Invalid API key. Check at https://aistudio.google.com/app/apikey"
            if "API_KEY" in str(e).upper()
            else str(e)
        )
        return {"success": False, "error": str(e), "suggestion": suggestion}


# ── Full analysis ───────────────────────────────────────────
async def get_analysis(stats: dict) -> dict:
    try:
        client = _get_client()
        if not client:
            return {"success": False, "error": "No API key configured"}

        cost_rate = settings.COST_PER_HOUR_INR
        prompt = f"""You are an expert in hospital equipment maintenance and failure analysis.

EQUIPMENT FAILURE DATA:
- Total Failures: {stats['total_failures']}
- Average Downtime: {stats['avg_downtime']:.2f} hours
- Total Downtime: {stats['total_downtime']} hours
- Critical Equipment Failures: {stats['critical_count']}

Most Common Failure Types:
{chr(10).join(f"- {t}: {c} failures" for t, c in list(stats['failure_types'].items())[:5])}

Most Affected Equipment:
{chr(10).join(f"- {t}: {c} failures" for t, c in list(stats['equipment_types'].items())[:5])}

Most Problematic Locations:
{chr(10).join(f"- {l}: {c} failures" for l, c in list(stats['locations'].items())[:5])}

TASK: Provide a comprehensive analysis with:
1. CRITICAL INSIGHTS (2-3 key findings)
2. URGENT PRIORITIES (top 3 actions needed immediately)
3. PREVENTIVE RECOMMENDATIONS (3-4 long-term strategies)
4. COST IMPACT ANALYSIS (estimated costs in INR, assume ₹{cost_rate:,.0f}/hr downtime cost)
5. RISK ASSESSMENT (patient safety and operational risks)

Be specific, data-driven, and actionable."""

        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt,
        )
        return {"success": True, "analysis": response.text, "model": settings.GEMINI_MODEL}

    except Exception as e:
        return {"success": False, "error": str(e)}


# ── Chat (multi-turn) ──────────────────────────────────────
async def get_chat_response(message: str, stats: dict, history: list) -> dict:
    client = _get_client()
    if not client:
        return {"success": False, "error": "No API key configured"}

    cost_rate = settings.COST_PER_HOUR_INR
    system_instruction = f"""You are an AI assistant for a hospital Equipment Failure Tracker.

CURRENT DATA:
- Total Failures: {stats['total_failures']}
- Average Downtime: {stats['avg_downtime']:.2f} hours
- Total Downtime: {stats['total_downtime']} hours
- Critical Failures: {stats['critical_count']}

Top Failure Types:
{chr(10).join(f"- {t}: {c}" for t, c in list(stats['failure_types'].items())[:3])}

Top Equipment:
{chr(10).join(f"- {t}: {c}" for t, c in list(stats['equipment_types'].items())[:3])}

INSTRUCTIONS:
- Use Indian Rupees (INR) for costs (₹{cost_rate:,.0f}/hr downtime)
- Be concise but informative (max 150 words)
- Use **bold** for emphasis"""

    # Build chat history in the new SDK format
    chat_history = []
    for h in history[-8:]:
        role = "model" if h.get("role") == "assistant" else "user"
        chat_history.append(
            types.Content(
                role=role,
                parts=[types.Part.from_text(text=h.get("content", ""))],
            )
        )

    last_error = ""
    for attempt in range(MAX_RETRIES):
        try:
            chat = client.chats.create(
                model=settings.GEMINI_MODEL,
                history=chat_history,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                ),
            )
            response = chat.send_message(message)
            return {"success": True, "reply": response.text}
        except Exception as e:
            last_error = str(e)
            if _is_retryable(last_error) and attempt < MAX_RETRIES - 1:
                await asyncio.sleep(2 ** attempt)  # 1s, 2s backoff
                continue
            break

    return {"success": False, "error": _friendly_error(last_error)}
