# URL Shortener — Backend

A FastAPI-based REST API for creating short URLs, tracking clicks, and serving an analytics dashboard.

## Tech Stack

- **Python 3.10+** / **FastAPI 0.109**
- **Pydantic 2.5** for request/response validation
- **Uvicorn** as the ASGI server
- Mock JSON data (no external database required)

## Prerequisites

- Python 3.10 or higher
- pip

## Getting Started

```bash
# From the repository root
cd backend

# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the development server
uvicorn src.main:app --reload --port 8000
```

The API will be available at **http://localhost:8000**.

## API Endpoints

| Method | Path                            | Description                       |
|--------|---------------------------------|-----------------------------------|
| POST   | `/api/v1/urls`                  | Create a new short URL            |
| GET    | `/api/v1/urls`                  | List all URLs with click counts   |
| GET    | `/api/v1/urls/{short_code}`     | Get URL details and analytics     |
| GET    | `/api/v1/analytics/dashboard`   | Aggregated dashboard data         |
| GET    | `/{short_code}`                 | Redirect to the original URL      |
| GET    | `/health`                       | Health check                      |

## Project Structure

```
backend/
├── requirements.txt
└── src/
    ├── main.py                # App entry point, CORS, redirect
    ├── api/
    │   ├── urls.py            # URL CRUD endpoints
    │   └── analytics.py       # Dashboard endpoint
    ├── models/
    │   └── schemas.py         # Pydantic models
    ├── services/
    │   └── mock_db.py         # Data access layer (JSON files)
    └── data/
        ├── urls.json          # Mock URL data
        └── clicks.json        # Mock click events
```
