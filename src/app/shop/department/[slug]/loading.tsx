import { ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function DepartmentLoading() {
  return (
    <PageSkeleton>
      <Skeleton className="h-4 w-48" />
      <Skeleton className="mt-4 h-8 w-56" />
      <Skeleton className="mt-2 h-4 w-24" />
      <ProductGridSkeleton count={12} className="mt-8" />
    </PageSkeleton>
  );
}
