import Link from "next/link";
import { ALL_PRODUCTS_HREF } from "@/lib/shop-routes";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/products";

interface DealsHeroProps {
  dealCount: number;
  activeCategoryLabel?: string;
}

/** Static deals banner — shown when there are no live deals to put in the carousel. */
export function DealsHero({ dealCount, activeCategoryLabel }: DealsHeroProps) {
  const title = activeCategoryLabel
    ? `${activeCategoryLabel} deals`
    : "Today's Deals";

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-brand-600 text-white shadow-lg">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-12 left-1/4 h-32 w-32 rounded-full bg-brand-900/20 blur-2xl"
        aria-hidden
      />
      <div className="relative px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
            Limited time
          </span>
          <span className="rounded-full bg-zinc-900/30 px-3 py-1 text-xs font-medium">
            {dealCount} deal{dealCount !== 1 ? "s" : ""} live
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-xl text-base text-white/90 sm:text-lg">
          Hand-picked offers with top ratings — save big on bestsellers before
          they&apos;re gone.
        </p>
        <ul className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
          <li className="rounded-lg bg-white/15 px-3 py-2 backdrop-blur-sm">Up to 35% off</li>
          <li className="rounded-lg bg-white/15 px-3 py-2 backdrop-blur-sm">
            Free shipping {formatPrice(FREE_SHIPPING_THRESHOLD)}+
          </li>
          <li className="rounded-lg bg-white/15 px-3 py-2 backdrop-blur-sm">Top-rated picks</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={ALL_PRODUCTS_HREF}
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-md transition hover:bg-brand-50"
          >
            Browse all products
          </Link>
          <Link
            href="/signup"
            className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Join for faster checkout
          </Link>
        </div>
      </div>
    </section>
  );
}
