"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { ProductImage } from "@/components/ProductImage";
import { DealsHero } from "@/components/DealsHero";
import { listItemToCartProduct } from "@/lib/product-mapper";
import { getDealMeta } from "@/lib/deals";
import { formatPrice, productNeedsSizeSelection } from "@/lib/products";
import type { ProductListItem } from "@/lib/types";

/** Above this many slides, dots become noise — arrows and a counter take over. */
const MAX_DOTS = 8;

interface DealsCarouselHeroProps {
  deals: ProductListItem[];
  activeCategoryLabel?: string;
}

function DealSlide({
  product,
  priority,
}: {
  product: ProductListItem;
  priority: boolean;
}) {
  const { listPrice, savingsPercent } = getDealMeta(product);
  const cartProduct = listItemToCartProduct(product);

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
      <div className="relative aspect-[4/3] bg-zinc-100 lg:aspect-auto lg:min-h-[280px]">
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          variant="gallery"
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={priority}
        />
        <span className="absolute left-4 top-4 rounded-lg bg-red-600 px-3 py-1 text-sm font-bold text-white shadow">
          Today&apos;s deal · {savingsPercent}% off
        </span>
      </div>

      <div className="p-5 sm:p-6 lg:p-8">
        <h2 className="text-xl font-bold text-zinc-900 sm:text-3xl">{product.name}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          <span className="text-amber-500">★</span>
          <span className="font-medium text-zinc-800">{product.rating}</span>
          <span>({product.reviewCount.toLocaleString()} reviews)</span>
          {product.size && <span>· Size {product.size}</span>}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-bold text-brand-700">
            {formatPrice(product.price)}
          </span>
          <span className="text-lg text-zinc-400 line-through">
            {formatPrice(listPrice)}
          </span>
          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-sm font-semibold text-red-700">
            Save {savingsPercent}%
          </span>
        </div>
        {product.stock <= 25 && (
          <p className="mt-3 text-sm font-medium text-orange-700">
            Only {product.stock} left in stock — order soon
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {productNeedsSizeSelection(product) ? (
            <Link
              href={`/product/${product.id}`}
              className="inline-flex items-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Choose size & buy
            </Link>
          ) : (
            <AddToCartButton product={cartProduct} />
          )}
          <Link
            href={`/product/${product.id}`}
            className="inline-flex items-center rounded-xl border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
          >
            View details
          </Link>
        </div>
      </div>
    </div>
  );
}

export function DealsCarouselHero({
  deals,
  activeCategoryLabel,
}: DealsCarouselHeroProps) {
  const [index, setIndex] = useState(0);
  const count = deals.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  if (count === 0) {
    return (
      <DealsHero dealCount={0} activeCategoryLabel={activeCategoryLabel} />
    );
  }

  const title = activeCategoryLabel
    ? `${activeCategoryLabel} deals`
    : "Today's Deals";
  const showDots = count > 1 && count <= MAX_DOTS;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      className="overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-brand-600 p-1 shadow-lg"
    >
      <div className="overflow-hidden rounded-[14px] bg-gradient-to-r from-amber-50 to-white">
        <div className="flex items-center justify-between gap-4 border-b border-amber-100 bg-gradient-to-r from-amber-100/80 to-orange-50 px-4 py-3 sm:px-8 sm:py-4">
          <div className="min-w-0">
            <h1 className="text-base font-bold text-amber-950 sm:text-lg">{title}</h1>
            <p className="text-xs text-amber-900/80 sm:text-sm">
              {count} deal{count !== 1 ? "s" : ""} live · limited-time prices
            </p>
          </div>

          {count > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-xs font-medium tabular-nums text-amber-900/80" aria-live="polite">
                {index + 1} / {count}
              </span>
              <CarouselButton direction="prev" onClick={() => goTo(index - 1)} />
              <CarouselButton direction="next" onClick={() => goTo(index + 1)} />
            </div>
          )}
        </div>

        <DealSlide product={deals[index]} priority={index === 0} />

        {showDots && (
          <div className="flex flex-wrap justify-center gap-2 border-t border-amber-100 px-6 py-4">
            {deals.map((deal, i) => (
              <button
                key={deal.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show deal ${i + 1}: ${deal.name}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition ${
                  i === index
                    ? "w-8 bg-brand-600"
                    : "w-2.5 bg-amber-200 hover:bg-amber-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CarouselButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous deal" : "Next deal"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-200 bg-white text-amber-900 shadow-sm transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
        {direction === "prev" ? (
          <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 0 1-.02 1.06L8.83 10l3.94 3.71a.75.75 0 1 1-1.04 1.08l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 0 1 1.06.02Z" clipRule="evenodd" />
        ) : (
          <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.17 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z" clipRule="evenodd" />
        )}
      </svg>
    </button>
  );
}
