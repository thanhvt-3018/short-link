"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import LinkDetailComponent from "@/components/analytics/LinkDetail";
import ErrorAlert from "@/components/shared/ErrorAlert";
import Spinner from "@/components/shared/Spinner";
import { getUrlDetail, type URLDetail } from "@/services/api";

export default function LinkDetailPage() {
  const params = useParams();
  const shortCode = params.short_code as string;

  const [detail, setDetail] = useState<URLDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDetail = useCallback(() => {
    if (!shortCode) return;
    setIsLoading(true);
    setError(null);
    getUrlDetail(shortCode)
      .then(setDetail)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load link details")
      )
      .finally(() => setIsLoading(false));
  }, [shortCode]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return (
    <div>
      <Link
        href="/my-links"
        className="text-sm text-indigo-600 hover:underline mb-4 inline-block"
      >
        ← Back to My Links
      </Link>

      {isLoading && <Spinner />}
      {error && <ErrorAlert message={error} onRetry={fetchDetail} />}
      {detail && <LinkDetailComponent detail={detail} />}
    </div>
  );
}
