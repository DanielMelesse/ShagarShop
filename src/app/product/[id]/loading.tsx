import { PageSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ProductLoading() {
  return (
    <PageSkeleton>
      <Skeleton className="mb-6 h-4 w-56" />
      <div className="grid gap-10 lg:grid-cols-2">
        <Skeleton className="aspect-square rounded-2xl" />
        <div>
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 h-9 w-4/5" />
          <Skeleton className="mt-3 h-6 w-24 rounded-full" />
          <Skeleton className="mt-6 h-9 w-40" />
          <Skeleton className="mt-6 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-11/12" />
          <Skeleton className="mt-2 h-4 w-3/4" />
          <Skeleton className="mt-8 h-12 w-48 rounded-xl" />
        </div>
      </div>
    </PageSkeleton>
  );
}
