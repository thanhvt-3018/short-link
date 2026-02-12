from collections import defaultdict
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter

from src.models.schemas import (
    DashboardResponse,
    DailyClicksItem,
    WeeklyClicksItem,
    URLResponse,
)
from src.services.mock_db import get_all_urls, get_all_clicks, count_clicks_for_url

router = APIRouter(prefix="/api/v1/analytics", tags=["analytics"])


@router.get("/dashboard", response_model=DashboardResponse)
def get_dashboard():
    clicks = get_all_clicks()
    urls = get_all_urls()
    now = datetime.now(timezone.utc)

    # --- Daily clicks (last 7 days) ---
    daily_counts: dict[str, int] = defaultdict(int)
    for i in range(7):
        day = (now - timedelta(days=i)).strftime("%Y-%m-%d")
        daily_counts[day] = 0  # ensure all 7 days are present

    for click in clicks:
        day_str = click.timestamp.strftime("%Y-%m-%d")
        if day_str in daily_counts:
            daily_counts[day_str] += 1

    daily_clicks = sorted(
        [DailyClicksItem(date=k, count=v) for k, v in daily_counts.items()],
        key=lambda x: x.date,
    )

    # --- Weekly clicks (last 4 weeks) ---
    weekly_counts: dict[str, int] = defaultdict(int)
    for i in range(4):
        week_start = now - timedelta(weeks=i, days=now.weekday())
        week_label = week_start.strftime("%Y-W%W")
        weekly_counts[week_label] = 0

    for click in clicks:
        week_label = click.timestamp.strftime("%Y-W%W")
        if week_label in weekly_counts:
            weekly_counts[week_label] += 1

    weekly_clicks = sorted(
        [WeeklyClicksItem(week=k, count=v) for k, v in weekly_counts.items()],
        key=lambda x: x.week,
    )

    # --- Top links (top 5 by click count) ---
    url_click_counts = []
    for url in urls:
        click_count = count_clicks_for_url(url.id)
        url_click_counts.append(
            URLResponse(
                id=url.id,
                short_code=url.short_code,
                original_url=url.original_url,
                created_at=url.created_at,
                clicks=click_count,
            )
        )
    top_links = sorted(
        url_click_counts, key=lambda x: x.clicks, reverse=True)[:5]

    return DashboardResponse(
        daily_clicks=daily_clicks,
        weekly_clicks=weekly_clicks,
        top_links=top_links,
    )
