import Link from "next/link";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  action?: { href: string; label: string };
  className?: string;
}

/** Dashed placeholder shown when a list or section has nothing to display. */
export function EmptyState({
  title,
  description,
  action,
  className = "mt-16",
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center ${className}`}
    >
      <p className="text-lg font-medium text-zinc-800">{title}</p>
      {description && (
        <p className="mt-2 text-sm text-zinc-500">{description}</p>
      )}
      {action && (
        <Link
          href={action.href}
          className="mt-6 inline-block rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
