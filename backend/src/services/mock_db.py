import json
import os
import uuid
import string
import random
from datetime import datetime, timezone
from typing import Optional

from src.models.schemas import URLModel, ClickModel

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
URLS_FILE = os.path.join(DATA_DIR, "urls.json")
CLICKS_FILE = os.path.join(DATA_DIR, "clicks.json")


def _load_json(filepath: str) -> list[dict]:
    with open(filepath, "r") as f:
        return json.load(f)


def _save_json(filepath: str, data: list[dict]) -> None:
    with open(filepath, "w") as f:
        json.dump(data, f, indent=2, default=str)


def _generate_short_code(length: int = 6) -> str:
    chars = string.ascii_letters + string.digits
    return "".join(random.choices(chars, k=length))


# --- URL operations ---


def get_all_urls() -> list[URLModel]:
    raw = _load_json(URLS_FILE)
    return [URLModel(**item) for item in raw if not item.get("is_deleted", False)]


def get_url_by_short_code(short_code: str) -> Optional[URLModel]:
    raw = _load_json(URLS_FILE)
    for item in raw:
        if item["short_code"] == short_code and not item.get("is_deleted", False):
            return URLModel(**item)
    return None


def create_url(original_url: str) -> URLModel:
    raw = _load_json(URLS_FILE)

    # Ensure unique short code
    existing_codes = {item["short_code"] for item in raw}
    short_code = _generate_short_code()
    while short_code in existing_codes:
        short_code = _generate_short_code()

    new_url = URLModel(
        id=str(uuid.uuid4()),
        short_code=short_code,
        original_url=original_url,
        owner_id="mock_user",
        created_at=datetime.now(timezone.utc),
        is_deleted=False,
    )
    raw.append(new_url.model_dump())
    _save_json(URLS_FILE, raw)
    return new_url


# --- Click operations ---


def get_clicks_for_url(url_id: str) -> list[ClickModel]:
    raw = _load_json(CLICKS_FILE)
    return [ClickModel(**item) for item in raw if item["url_id"] == url_id]


def get_all_clicks() -> list[ClickModel]:
    raw = _load_json(CLICKS_FILE)
    return [ClickModel(**item) for item in raw]


def create_click(url_id: str, referrer: Optional[str], device_info: str) -> ClickModel:
    raw = _load_json(CLICKS_FILE)

    new_click = ClickModel(
        id=str(uuid.uuid4()),
        url_id=url_id,
        timestamp=datetime.now(timezone.utc),
        referrer=referrer,
        device_info=device_info,
    )
    raw.append(new_click.model_dump())
    _save_json(CLICKS_FILE, raw)
    return new_click


def count_clicks_for_url(url_id: str) -> int:
    raw = _load_json(CLICKS_FILE)
    return sum(1 for item in raw if item["url_id"] == url_id)
