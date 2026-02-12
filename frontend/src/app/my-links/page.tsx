"use client";

import { useCallback, useEffect, useState } from "react";
import LinkList from "@/components/analytics/LinkList";
import ErrorAlert from "@/components/shared/ErrorAlert";
import Spinner from "@/components/shared/Spinner";
import { getAllUrls, type URLItem } from "@/services/api";

export default function MyLinksPage() {
  const [links, setLinks] = useState<URLItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLinks = useCallback(() => {
    setIsLoading(true);
    setError(null);
    getAllUrls()
      .then(setLinks)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load links")
      )
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Links</h1>
      {isLoading && <Spinner />}
      {error && <ErrorAlert message={error} onRetry={fetchLinks} />}
      {!isLoading && !error && <LinkList links={links} />}
    </div>
  );
}
