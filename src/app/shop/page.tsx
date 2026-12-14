import Link from "next/link";
import { redirect } from "next/navigation";
import { DealsListing } from "@/components/deals/DealsListing";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { ShopPagination } from "@/components/shop/ShopPagination";
import { shuffleDeals } from "@/lib/deals";
import { getDepartmentBySlug } from "@/lib/departments";
import { categories } from "@/lib/products";
import { isCategory } from "@/lib/product-mapper";
import { filterProducts, SHOP_PAGE_SIZE } from "@/lib/products-server";
import { TODAYS_DEALS_HREF } from "@/lib/shop-routes";
import type { Category } from "@/lib/types";

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    department?: string;
    featured?: string;
    all?: string;
    q?: string;
    page?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const categoryParam = params.category;
  const departmentParam = params.department;
  const query = params.q?.trim();
  const featuredOnly = params.featured === "1";
  const showAllCatalog = params.all === "1";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  if (!featuredOnly && !showAllCatalog && !categoryParam && !departmentParam && !query) {
    redirect(TODAYS_DEALS_HREF);
  }

  const category =
    categoryParam && isCategory(categoryParam)
      ? (categoryParam as Category)
      : departmentParam
        ? getDepartmentBySlug(departmentParam)?.productCategory
        : undefined;

  const activeCategory = categories.find((c) => c.id === category);

  if (featuredOnly) {
    const result = await filterProducts({
      category,
      featured: true,
      query: query || undefined,
      page: 1,
      pageSize: 48,
    });

    return (
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        <DealsListing
          deals={shuffleDeals(result.products)}
          activeCategoryLabel={activeCategory?.label}
          showResetLink
        />
      </div>
    );
  }

  const { products, total, pageSize } = await filterProducts({
    category,
    query: query || undefined,
    page,
    pageSize: SHOP_PAGE_SIZE,
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const heading = query
    ? `Results for “${query}”`
    : activeCategory?.label ?? "All products";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-bold text-zinc-900">{heading}</h1>
      <p className="mt-3">
        <Link
          href={TODAYS_DEALS_HREF}
          className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900 transition hover:bg-amber-200"
        >
          Today&apos;s Deals — limited-time savings
        </Link>
      </p>

      {products.length === 0 ? (
        <EmptyState
          title="No products found"
          description={
            query
              ? "Check the spelling or try a broader search."
              : "Sellers haven't listed anything here yet."
          }
          action={{ href: TODAYS_DEALS_HREF, label: "Browse today's deals" }}
        />
      ) : (
        <>
          <p className="mt-6 text-sm text-zinc-500">
            Showing {(page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, total)} of {total}
          </p>
          <ProductGrid products={products} />
          <ShopPagination
            page={page}
            totalPages={totalPages}
            searchParams={{
              ...(categoryParam ? { category: categoryParam } : {}),
              ...(departmentParam ? { department: departmentParam } : {}),
              ...(showAllCatalog ? { all: "1" } : {}),
              ...(query ? { q: query } : {}),
            }}
          />
        </>
      )}
    </div>
  );
}
