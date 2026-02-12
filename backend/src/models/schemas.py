from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


# --- Request schemas ---


class URLCreateRequest(BaseModel):
    original_url: str = Field(...,
                              description="The original long URL to be shortened")


# --- Entity schemas ---


class URLModel(BaseModel):
    id: str
    short_code: str
    original_url: str
    owner_id: Optional[str] = "mock_user"
    created_at: datetime
    is_deleted: bool = False


class ClickModel(BaseModel):
    id: str
    url_id: str
    timestamp: datetime
    referrer: Optional[str] = None
    device_info: str = "Desktop"


# --- Response schemas ---


class URLResponse(BaseModel):
    id: str
    short_code: str
    original_url: str
    created_at: datetime
    clicks: int = 0


class URLDetailResponse(URLResponse):
    referrers: list[dict] = []
    devices: list[dict] = []
    recent_clicks: list[ClickModel] = []


class DailyClicksItem(BaseModel):
    date: str
    count: int


class WeeklyClicksItem(BaseModel):
    week: str
    count: int


class DashboardResponse(BaseModel):
    daily_clicks: list[DailyClicksItem] = []
    weekly_clicks: list[WeeklyClicksItem] = []
    top_links: list[URLResponse] = []
