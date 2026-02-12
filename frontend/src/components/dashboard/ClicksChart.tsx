"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DailyItem {
  date: string;
  count: number;
}

interface WeeklyItem {
  week: string;
  count: number;
}

interface ClicksChartProps {
  dailyClicks: DailyItem[];
  weeklyClicks: WeeklyItem[];
}

export default function ClicksChart({
  dailyClicks,
  weeklyClicks,
}: ClicksChartProps) {
  const [view, setView] = useState<"daily" | "weekly">("daily");

  const data =
    view === "daily"
      ? dailyClicks.map((d) => ({ label: d.date, count: d.count }))
      : weeklyClicks.map((w) => ({ label: w.week, count: w.count }));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Click Trends</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setView("daily")}
            className={`px-3 py-1 text-sm rounded-md ${
              view === "daily"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setView("weekly")}
            className={`px-3 py-1 text-sm rounded-md ${
              view === "weekly"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Weekly
          </button>
        </div>
      </div>

      {data.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No click data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
