# URL Shortener — Frontend

A Next.js 14 application providing the UI for creating short URLs, viewing link analytics, and a dashboard.

## Tech Stack

- **Next.js 14.1** (App Router) / **React 18** / **TypeScript**
- **Tailwind CSS 3.3** for styling
- **Recharts 2.10** for analytics charts

## Prerequisites

- Node.js 18+ and npm

## Getting Started

```bash
# From the repository root
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

> Make sure the backend is running on port 8000. The API URL defaults to `http://localhost:8000` and can be overridden with the `NEXT_PUBLIC_API_URL` environment variable.

## Pages

| Path                        | Description                                  |
|-----------------------------|----------------------------------------------|
| `/`                         | Home — paste a URL and create a short link   |
| `/my-links`                 | List all created links with click counts     |
| `/my-links/[short_code]`   | Detailed analytics for a single link         |
| `/dashboard`                | Aggregated analytics dashboard               |

## Project Structure

```
frontend/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── src/
    ├── app/
    │   ├── layout.tsx               # Root layout with Navbar
    │   ├── page.tsx                 # Shorten URL page
    │   ├── globals.css
    │   ├── my-links/
    │   │   ├── page.tsx             # My Links listing
    │   │   └── [short_code]/
    │   │       └── page.tsx         # Link detail / analytics
    │   └── dashboard/
    │       └── page.tsx             # Dashboard
    ├── components/
    │   ├── layout/
    │   │   └── Navbar.tsx
    │   ├── shorten/
    │   │   ├── URLForm.tsx
    │   │   └── URLResult.tsx
    │   ├── analytics/
    │   │   ├── LinkList.tsx
    │   │   └── LinkDetail.tsx
    │   └── dashboard/
    │       ├── ClicksChart.tsx
    │       └── TopLinks.tsx
    └── services/
        └── api.ts                   # API client
```
