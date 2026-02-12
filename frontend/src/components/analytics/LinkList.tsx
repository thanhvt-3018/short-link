"use client";

import Link from "next/link";
import type { URLItem } from "@/services/api";

interface LinkListProps {
  links: URLItem[];
}

export default function LinkList({ links }: LinkListProps) {
  if (links.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No links yet.</p>
        <p className="text-sm mt-1">
          Go to the{" "}
          <Link href="/" className="text-indigo-600 hover:underline">
            home page
          </Link>{" "}
          to create your first short link.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {links.map((link) => (
        <Link
          key={link.id}
          href={`/my-links/${link.short_code}`}
          className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-indigo-600 font-medium">/{link.short_code}</p>
              <p className="text-sm text-gray-500 truncate mt-0.5">
                {link.original_url}
              </p>
            </div>
            <div className="ml-4 text-right shrink-0">
              <p className="text-2xl font-bold text-gray-900">{link.clicks}</p>
              <p className="text-xs text-gray-400">clicks</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Created: {new Date(link.created_at).toLocaleDateString()}
          </p>
        </Link>
      ))}
    </div>
  );
}
