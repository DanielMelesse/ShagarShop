/** Grey shimmer block used by route loading states. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-zinc-200/70 ${className}`} />;
}

/** Page container matching the storefront pages' padding and max width. */
export function PageSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading…</span>
      {children}
    </div>
  );
}
