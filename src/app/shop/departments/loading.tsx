import { ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function DepartmentsLoading() {
  return (
    <PageSkeleton>
      <Skeleton className="h-40 rounded-2xl" />
      <Skeleton className="mt-12 h-6 w-32" />
      <Skeleton className="mt-2 h-4 w-72" />
      <ProductGridSkeleton count={4} />
      <Skeleton className="mt-12 h-6 w-32" />
      <ProductGridSkeleton count={4} />
    </PageSkeleton>
  );
}
