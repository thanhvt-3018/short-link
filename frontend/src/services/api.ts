const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface URLItem {
  id: string;
  short_code: string;
  original_url: string;
  created_at: string;
  clicks: number;
}

export interface URLDetail extends URLItem {
  referrers: { source: string; count: number }[];
  devices: { device: string; count: number }[];
  recent_clicks: ClickItem[];
}

export interface ClickItem {
  id: string;
  url_id: string;
  timestamp: string;
  referrer: string | null;
  device_info: string;
}

export interface DashboardData {
  daily_clicks: { date: string; count: number }[];
  weekly_clicks: { week: string; count: number }[];
  top_links: URLItem[];
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.detail || `API error: ${res.status}`);
  }
  return res.json();
}

export async function createShortUrl(originalUrl: string): Promise<URLItem> {
  return apiFetch<URLItem>("/api/v1/urls", {
    method: "POST",
    body: JSON.stringify({ original_url: originalUrl }),
  });
}

export async function getAllUrls(): Promise<URLItem[]> {
  return apiFetch<URLItem[]>("/api/v1/urls");
}

export async function getUrlDetail(shortCode: string): Promise<URLDetail> {
  return apiFetch<URLDetail>(`/api/v1/urls/${shortCode}`);
}

export async function getDashboard(): Promise<DashboardData> {
  return apiFetch<DashboardData>("/api/v1/analytics/dashboard");
}
