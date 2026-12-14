import { ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ShopLoading() {
  return (
    <PageSkeleton>
      <Skeleton className="h-8 w-56" />
      <Skeleton className="mt-4 h-9 w-72 rounded-full" />
      <Skeleton className="mt-6 h-4 w-36" />
      <ProductGridSkeleton count={12} />
    </PageSkeleton>
  );
}
