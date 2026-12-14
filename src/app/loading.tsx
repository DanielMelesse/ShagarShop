import { ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

// Default for any route without its own loading state (home page included):
// a hero block and a product grid, matching the deals layout.
export default function Loading() {
  return (
    <PageSkeleton>
      <Skeleton className="h-72 rounded-2xl sm:h-80" />
      <Skeleton className="mt-10 h-6 w-40" />
      <Skeleton className="mt-2 h-4 w-28" />
      <ProductGridSkeleton count={8} />
    </PageSkeleton>
  );
}
