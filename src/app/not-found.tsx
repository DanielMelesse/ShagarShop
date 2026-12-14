import Link from "next/link";
import { ALL_DEPARTMENTS_HREF } from "@/lib/departments";
import { TODAYS_DEALS_HREF } from "@/lib/shop-routes";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-900">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm text-zinc-500">
        The product may have sold out or been removed by the seller.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={TODAYS_DEALS_HREF}
          className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Today&apos;s deals
        </Link>
        <Link
          href={ALL_DEPARTMENTS_HREF}
          className="rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
        >
          All departments
        </Link>
      </div>
    </div>
  );
}
