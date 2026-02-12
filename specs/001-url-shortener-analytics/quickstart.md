# Quickstart: URL Shortener with Mock Data

This guide provides instructions to set up and run the URL shortener application locally. The project consists of a Python (FastAPI) backend and a Next.js frontend.

## Prerequisites

- Python 3.11+
- Node.js 18+
- `pip` and `npm` (or `yarn`)

## Setup and Installation

### 1. Backend (Python/FastAPI)

Navigate to the `backend` directory and set up the environment.

```bash
# Navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows, use `venv\Scripts\activate`

# Install dependencies
pip install -r requirements.txt
```

### 2. Frontend (Next.js)

Navigate to the `frontend` directory and install the dependencies.

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

Both the backend and frontend servers must be running concurrently.

### 1. Start the Backend Server

In the `backend` directory, run the following command:

```bash
# Make sure your virtual environment is activated
uvicorn main:app --reload --port 8000
```
The API server will be available at `http://localhost:8000`.

### 2. Start the Frontend Server

In a separate terminal, navigate to the `frontend` directory and run:

```bash
npm run dev
```
The frontend application will be available at `http://localhost:3000`.

## How to Use

1.  **Open the application**: Open your browser and go to `http://localhost:3000`.
2.  **Create a short link**: Paste a long URL into the input box and click the "Shorten" button.
3.  **View Analytics**: Navigate to the "Dashboard" or "My Links" pages to see the click statistics for your created links. The application will use mock data served by the backend.
