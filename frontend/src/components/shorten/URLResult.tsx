"use client";

import { useState } from "react";
import type { URLItem } from "@/services/api";

interface URLResultProps {
  result: URLItem;
}

export default function URLResult({ result }: URLResultProps) {
  const [copied, setCopied] = useState(false);
  const shortUrl = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/${result.short_code}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-2xl mt-6 p-4 bg-white rounded-lg border border-green-200 shadow-sm">
      <p className="text-sm text-gray-500 mb-1">Your shortened URL:</p>
      <div className="flex items-center gap-3">
        <a
          href={shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 font-medium text-lg hover:underline break-all"
        >
          {shortUrl}
        </a>
        <button
          onClick={handleCopy}
          className="shrink-0 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2 truncate">
        Original: {result.original_url}
      </p>
    </div>
  );
}
