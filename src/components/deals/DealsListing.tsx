import Link from "next/link";
import { DealsCarouselHero } from "@/components/deals/DealsCarouselHero";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { ALL_PRODUCTS_HREF, TODAYS_DEALS_HREF } from "@/lib/shop-routes";
import type { ProductListItem } from "@/lib/types";

/** Hero carousel + full deals grid. Shared by the home page and /shop?featured=1. */
export function DealsListing({
  deals,
  activeCategoryLabel,
  showResetLink = false,
}: {
  deals: ProductListItem[];
  activeCategoryLabel?: string;
  /** Offer a link back to all deals (useful when a category filter is applied). */
  showResetLink?: boolean;
}) {
  return (
    <>
      <DealsCarouselHero deals={deals} activeCategoryLabel={activeCategoryLabel} />

      {deals.length === 0 ? (
        <EmptyState
          title="No deals found"
          description="Try another category or check back tomorrow."
          action={
            showResetLink
              ? { href: TODAYS_DEALS_HREF, label: "View all deals" }
              : undefined
          }
        />
      ) : (
        <section className="mt-10" aria-labelledby="all-deals-heading">
          <h2 id="all-deals-heading" className="text-xl font-bold text-zinc-900">
            All deals
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            {deals.length} product{deals.length !== 1 ? "s" : ""} on sale
          </p>
          <ProductGrid products={deals} deal className="mt-6" />
        </section>
      )}

      <section className="mt-14 rounded-2xl bg-zinc-900 px-6 py-8 text-center text-white sm:px-10">
        <h2 className="text-lg font-bold">Want more than deals?</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Explore our full catalog — new arrivals across every category.
        </p>
        <Link
          href={ALL_PRODUCTS_HREF}
          className="mt-5 inline-block rounded-xl bg-brand-600 px-8 py-3 text-sm font-semibold transition hover:bg-brand-500"
        >
          Shop everything
        </Link>
      </section>
    </>
  );
}
