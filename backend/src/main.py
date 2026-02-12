from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse

from src.api.urls import router as urls_router
from src.api.analytics import router as analytics_router
from src.services.mock_db import get_url_by_short_code, create_click

app = FastAPI(title="URL Shortener API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(urls_router)
app.include_router(analytics_router)


def _parse_device(user_agent: str) -> str:
    ua_lower = user_agent.lower()
    if "mobile" in ua_lower or "android" in ua_lower or "iphone" in ua_lower:
        return "Mobile"
    if "tablet" in ua_lower or "ipad" in ua_lower:
        return "Tablet"
    return "Desktop"


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/{short_code}")
def redirect_to_original(short_code: str, request: Request):
    from fastapi import HTTPException

    # Skip API routes
    if short_code.startswith("api"):
        raise HTTPException(status_code=404, detail="Not found")

    url = get_url_by_short_code(short_code)
    if not url:
        raise HTTPException(status_code=404, detail="Short URL not found")

    # Log click event
    referrer = request.headers.get("referer")
    user_agent = request.headers.get("user-agent", "")
    device_info = _parse_device(user_agent)
    create_click(url_id=url.id, referrer=referrer, device_info=device_info)

    return RedirectResponse(url=url.original_url, status_code=307)
