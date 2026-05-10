import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-page px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface shadow-sm mb-6">
        <AlertCircle className="h-8 w-8 text-text-mut" />
      </div>
      <h1 className="text-3xl font-bold text-text-main mb-2">404 - Page Not Found</h1>
      <p className="text-text-sec mb-8 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/dashboard/pos"
        className="rounded-md bg-primary-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
      >
        Return to POS
      </Link>
    </div>
  );
}
