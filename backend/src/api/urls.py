import re
from fastapi import APIRouter, HTTPException

from src.models.schemas import URLCreateRequest, URLResponse, URLDetailResponse
from src.services.mock_db import (
    create_url,
    get_all_urls,
    get_url_by_short_code,
    get_clicks_for_url,
    count_clicks_for_url,
)

router = APIRouter(prefix="/api/v1/urls", tags=["urls"])

URL_REGEX = re.compile(
    r"^https?://"
    r"(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+"
    r"[a-zA-Z]{2,}"
    r"(?::\d{1,5})?"
    r"(?:/[^\s]*)?$"
)


@router.post("", response_model=URLResponse, status_code=201)
def create_short_url(request: URLCreateRequest):
    if not URL_REGEX.match(request.original_url):
        raise HTTPException(status_code=400, detail="Invalid URL format")

    url = create_url(request.original_url)
    return URLResponse(
        id=url.id,
        short_code=url.short_code,
        original_url=url.original_url,
        created_at=url.created_at,
        clicks=0,
    )


@router.get("", response_model=list[URLResponse])
def list_urls():
    urls = get_all_urls()
    result = []
    for url in urls:
        clicks = count_clicks_for_url(url.id)
        result.append(
            URLResponse(
                id=url.id,
                short_code=url.short_code,
                original_url=url.original_url,
                created_at=url.created_at,
                clicks=clicks,
            )
        )
    return result


@router.get("/{short_code}", response_model=URLDetailResponse)
def get_url_details(short_code: str):
    url = get_url_by_short_code(short_code)
    if not url:
        raise HTTPException(status_code=404, detail="Short URL not found")

    clicks = get_clicks_for_url(url.id)
    total_clicks = len(clicks)

    # Aggregate referrers
    referrer_counts: dict[str, int] = {}
    for click in clicks:
        source = click.referrer if click.referrer else "Direct"
        referrer_counts[source] = referrer_counts.get(source, 0) + 1
    referrers = [{"source": k, "count": v} for k, v in referrer_counts.items()]

    # Aggregate devices
    device_counts: dict[str, int] = {}
    for click in clicks:
        device_counts[click.device_info] = device_counts.get(
            click.device_info, 0) + 1
    devices = [{"device": k, "count": v} for k, v in device_counts.items()]

    return URLDetailResponse(
        id=url.id,
        short_code=url.short_code,
        original_url=url.original_url,
        created_at=url.created_at,
        clicks=total_clicks,
        referrers=referrers,
        devices=devices,
        recent_clicks=sorted(
            clicks, key=lambda c: c.timestamp, reverse=True)[:10],
    )
