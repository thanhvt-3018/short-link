"use client";

import { useCallback, useEffect, useState } from "react";
import { getDashboard } from "@/services/api";
import ClicksChart from "@/components/dashboard/ClicksChart";
import TopLinks from "@/components/dashboard/TopLinks";
import ErrorAlert from "@/components/shared/ErrorAlert";
import Spinner from "@/components/shared/Spinner";

interface DashboardData {
  daily_clicks: { date: string; count: number }[];
  weekly_clicks: { week: string; count: number }[];
  top_links: {
    id: string;
    short_code: string;
    original_url: string;
    created_at: string;
    clicks: number;
  }[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(() => {
    setLoading(true);
    setError("");
    getDashboard()
      .then((d) => setData(d as DashboardData))
      .catch(() => setError("Failed to load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return <Spinner />;
  }

  if (error || !data) {
    return (
      <div className="py-10">
        <ErrorAlert message={error || "Something went wrong."} onRetry={fetchDashboard} />
      </div>
    );
  }

  const totalClicks = data.top_links.reduce((sum, l) => sum + l.clicks, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Analytics Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Overview of all your link performance
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-gray-500">Total Links</p>
          <p className="text-3xl font-bold text-gray-900">
            {data.top_links.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-gray-500">Total Clicks</p>
          <p className="text-3xl font-bold text-gray-900">{totalClicks}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-gray-500">Avg Clicks / Link</p>
          <p className="text-3xl font-bold text-gray-900">
            {data.top_links.length > 0
              ? (totalClicks / data.top_links.length).toFixed(1)
              : 0}
          </p>
        </div>
      </div>

      {/* Chart */}
      <ClicksChart
        dailyClicks={data.daily_clicks}
        weeklyClicks={data.weekly_clicks}
      />

      {/* Top links */}
      <TopLinks links={data.top_links} />
    </div>
  );
}
