import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { ShopPagination } from "@/components/shop/ShopPagination";
import {
  ALL_DEPARTMENTS_HREF,
  ALL_DEPARTMENTS_LABEL,
  getDepartmentBySlug,
  isDepartmentSlug,
} from "@/lib/departments";
import { filterProductsByDepartment, SHOP_PAGE_SIZE } from "@/lib/products-server";

interface DepartmentPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: DepartmentPageProps) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);
  if (!department) return { title: "Department — ShegerShop" };
  return {
    title: `${department.label} — ShegerShop`,
    description: `Shop ${department.label} on ShegerShop.`,
  };
}

export default async function DepartmentPage({
  params,
  searchParams,
}: DepartmentPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

  if (!isDepartmentSlug(slug)) {
    notFound();
  }

  const department = getDepartmentBySlug(slug)!;

  if (department.href) {
    redirect(department.href);
  }

  const { products, total, pageSize } = await filterProductsByDepartment(slug, {
    page,
    pageSize: SHOP_PAGE_SIZE,
  });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <nav className="text-sm text-zinc-500">
        <Link href={ALL_DEPARTMENTS_HREF} className="hover:text-brand-600">
          {ALL_DEPARTMENTS_LABEL}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-800">{department.label}</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-zinc-900">{department.label}</h1>
      <p className="mt-1 text-sm text-zinc-500">
        {total} product{total !== 1 ? "s" : ""}
      </p>

      {products.length === 0 ? (
        <EmptyState
          title="No products yet"
          description={`Check back soon — sellers are adding items to ${department.label}.`}
          action={{ href: ALL_DEPARTMENTS_HREF, label: "Browse all departments" }}
        />
      ) : (
        <>
          <ProductGrid products={products} className="mt-8" />
          <ShopPagination
            page={page}
            totalPages={totalPages}
            basePath={`/shop/department/${slug}`}
            searchParams={{}}
          />
        </>
      )}
    </div>
  );
}
