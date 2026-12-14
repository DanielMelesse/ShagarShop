"use client";

import Link from "next/link";
import { useEffect } from "react";
import { TODAYS_DEALS_HREF } from "@/lib/shop-routes";

export default function RouteError({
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
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
        Something went wrong
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-900">
        We couldn&apos;t load this page
      </h1>
      <p className="mt-3 text-sm text-zinc-500">
        This is usually temporary. Try again, or keep shopping from the deals page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Try again
        </button>
        <Link
          href={TODAYS_DEALS_HREF}
          className="rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
        >
          Go to deals
        </Link>
      </div>
      {error.digest && (
        <p className="mt-8 text-xs text-zinc-400">Reference: {error.digest}</p>
      )}
    </div>
  );
}
