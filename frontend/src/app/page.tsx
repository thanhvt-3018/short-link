"use client";

import { useState } from "react";
import URLForm from "@/components/shorten/URLForm";
import URLResult from "@/components/shorten/URLResult";
import { createShortUrl, type URLItem } from "@/services/api";

export default function Home() {
  const [result, setResult] = useState<URLItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (originalUrl: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await createShortUrl(originalUrl);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create short URL");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center pt-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Shorten Your URL</h1>
      <p className="text-gray-500 mb-8">
        Paste a long URL and get a short, trackable link.
      </p>
      <URLForm onSubmit={handleSubmit} isLoading={isLoading} />
      {error && (
        <div className="w-full max-w-2xl mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}
      {result && <URLResult result={result} />}
    </div>
  );
}
