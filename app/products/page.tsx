"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Pagination } from "@/components/ui/Pagination";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { debounce } from "@/lib/utils";
import type { ProductQuery } from "@/types";

const SORT_OPTIONS: { value: NonNullable<ProductQuery["sort"]>; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ProductsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [sort, setSort] = useState<ProductQuery["sort"]>(
    (searchParams.get("sort") as ProductQuery["sort"]) ?? "newest"
  );
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [rating, setRating] = useState(searchParams.get("rating") ?? "");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data: categories } = useCategories();

  const query: ProductQuery = useMemo(
    () => ({
      page,
      limit: 12,
      search: search || undefined,
      category: category || undefined,
      sort,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      rating: rating ? Number(rating) : undefined,
    }),
    [page, search, category, sort, minPrice, maxPrice, rating]
  );

  const { data, isLoading } = useProducts(query);

  // Sync filters to the URL so they survive refresh/back-nav, without spamming history.
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (sort && sort !== "newest") params.set("sort", sort);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (rating) params.set("rating", rating);
    if (page > 1) params.set("page", String(page));
    router.replace(`/products${params.toString() ? `?${params}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, sort, minPrice, maxPrice, rating, page]);

  const debouncedSetSearch = useMemo(() => debounce((v: string) => setSearch(v), 400), []);

  function resetFilters() {
    setSearch("");
    setCategory("");
    setSort("newest");
    setMinPrice("");
    setMaxPrice("");
    setRating("");
    setPage(1);
  }

  const activeFilterCount = [category, minPrice, maxPrice, rating].filter(Boolean).length;

  const FiltersPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Category</h3>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              checked={category === ""}
              onChange={() => {
                setCategory("");
                setPage(1);
              }}
            />
            All categories
          </label>
          {(categories ?? []).map((c) => (
            <label key={c._id} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={category === c.slug}
                onChange={() => {
                  setCategory(c.slug);
                  setPage(1);
                }}
              />
              {c.name}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">Price range</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            className="h-10 w-full rounded-md border border-surface-border bg-surface px-3 text-sm"
          />
          <span className="text-foreground-muted">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            className="h-10 w-full rounded-md border border-surface-border bg-surface px-3 text-sm"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">Minimum rating</h3>
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={rating === String(r)}
                onChange={() => {
                  setRating(String(r));
                  setPage(1);
                }}
              />
              {r}+ stars
            </label>
          ))}
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" checked={rating === ""} onChange={() => setRating("")} />
            Any rating
          </label>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" onClick={resetFilters} className="w-full">
          Clear filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-shop py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">All Products</h1>
          <p className="mt-1 text-sm text-foreground-muted">
            {data?.meta?.total ?? "—"} products found
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            defaultValue={search}
            onChange={(e) => debouncedSetSearch(e.target.value)}
            placeholder="Search products…"
            className="h-10 w-48 rounded-full border border-surface-border bg-surface px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60 sm:w-64"
          />
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value as ProductQuery["sort"])}
            className="w-auto"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
          <Button
            variant="outline"
            size="md"
            className="lg:hidden"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal size={16} />
            {activeFilterCount > 0 && `(${activeFilterCount})`}
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{FiltersPanel}</aside>

        {filtersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="absolute inset-0 bg-ink/50" onClick={() => setFiltersOpen(false)} />
            <div className="relative ml-auto h-full w-80 overflow-y-auto bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display font-semibold">Filters</h2>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              {FiltersPanel}
            </div>
          </div>
        )}

        <div>
          <ProductGrid products={data?.products} isLoading={isLoading} skeletonCount={12} />
          {data?.meta?.totalPages && data.meta.totalPages > 1 && (
            <div className="mt-10">
              <Pagination
                page={page}
                totalPages={data.meta.totalPages as number}
                onChange={(p) => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-shop py-10" />}>
      <ProductsPageContent />
    </Suspense>
  );
}
