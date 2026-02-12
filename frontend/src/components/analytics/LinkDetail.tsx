"use client";

import type { URLDetail } from "@/services/api";

interface LinkDetailProps {
  detail: URLDetail;
}

export default function LinkDetail({ detail }: LinkDetailProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">
          /{detail.short_code}
        </h2>
        <p className="text-sm text-gray-500 mt-1 break-all">
          {detail.original_url}
        </p>
        <div className="mt-4 flex items-center gap-6">
          <div>
            <p className="text-3xl font-bold text-indigo-600">{detail.clicks}</p>
            <p className="text-xs text-gray-400">Total clicks</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">
              Created: {new Date(detail.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Referrers */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Traffic Sources
          </h3>
          {detail.referrers.length === 0 ? (
            <p className="text-sm text-gray-400">No data yet</p>
          ) : (
            <div className="space-y-2">
              {detail.referrers.map((ref) => (
                <div
                  key={ref.source}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-gray-700 truncate">
                    {ref.source}
                  </span>
                  <span className="text-sm font-medium text-gray-900 ml-2">
                    {ref.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Devices */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Device Breakdown
          </h3>
          {detail.devices.length === 0 ? (
            <p className="text-sm text-gray-400">No data yet</p>
          ) : (
            <div className="space-y-2">
              {detail.devices.map((dev) => (
                <div
                  key={dev.device}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-gray-700">{dev.device}</span>
                  <span className="text-sm font-medium text-gray-900">
                    {dev.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent clicks */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Clicks
        </h3>
        {detail.recent_clicks.length === 0 ? (
          <p className="text-sm text-gray-400">No clicks yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-2 font-medium">Time</th>
                  <th className="pb-2 font-medium">Referrer</th>
                  <th className="pb-2 font-medium">Device</th>
                </tr>
              </thead>
              <tbody>
                {detail.recent_clicks.map((click) => (
                  <tr key={click.id} className="border-b last:border-0">
                    <td className="py-2 text-gray-700">
                      {new Date(click.timestamp).toLocaleString()}
                    </td>
                    <td className="py-2 text-gray-700">
                      {click.referrer || "Direct"}
                    </td>
                    <td className="py-2 text-gray-700">{click.device_info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
