import { ProductCard } from "@/components/ProductCard";
import type { ProductListItem } from "@/lib/types";

/** Two columns on phones (marketplace standard), up to four on desktop. */
export const PRODUCT_GRID_CLASS =
  "grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4";

export function ProductGrid({
  products,
  deal = false,
  className = "mt-6",
}: {
  products: ProductListItem[];
  deal?: boolean;
  className?: string;
}) {
  return (
    <div className={`${PRODUCT_GRID_CLASS} ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} deal={deal} />
      ))}
    </div>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="aspect-square animate-pulse bg-zinc-100" />
      <div className="space-y-2 p-3 sm:p-4">
        <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-200" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-100" />
        <div className="flex items-center justify-between pt-3">
          <div className="h-5 w-20 animate-pulse rounded bg-zinc-200" />
          <div className="h-7 w-14 animate-pulse rounded-lg bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

/** Placeholder grid shown by route loading states while products stream in. */
export function ProductGridSkeleton({
  count = 8,
  className = "mt-6",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      className={`${PRODUCT_GRID_CLASS} ${className}`}
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
