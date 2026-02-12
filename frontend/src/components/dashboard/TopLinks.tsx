"use client";

import Link from "next/link";

interface TopLink {
  id: string;
  short_code: string;
  original_url: string;
  created_at: string;
  clicks: number;
}

interface TopLinksProps {
  links: TopLink[];
}

export default function TopLinks({ links }: TopLinksProps) {
  if (links.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Links</h2>
        <p className="text-gray-500 text-center py-4">No links yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Top Performing Links
      </h2>
      <div className="space-y-3">
        {links.map((link, index) => (
          <Link
            key={link.id}
            href={`/my-links/${link.short_code}`}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-indigo-600 text-sm">
                /{link.short_code}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {link.original_url}
              </p>
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {link.clicks} click{link.clicks !== 1 ? "s" : ""}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
