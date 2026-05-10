"use client";

import { useEffect } from "next";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center bg-page px-4 text-center rounded-xl border border-border-custom shadow-xs mt-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-error-50 mb-6">
        <AlertTriangle className="h-8 w-8 text-error-600" />
      </div>
      <h2 className="text-2xl font-bold text-text-main mb-2">Something went wrong!</h2>
      <p className="text-text-sec mb-8 max-w-md">
        An unexpected error occurred. Please try again.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-md bg-primary-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
      >
        Try again
      </button>
    </div>
  );
}
