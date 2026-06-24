import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { PackageSearch } from "lucide-react";

interface ProductGridProps {
  products?: Product[];
  isLoading?: boolean;
  skeletonCount?: number;
  columns?: 2 | 3 | 4;
}

export function ProductGrid({ products, isLoading, skeletonCount = 8, columns = 4 }: ProductGridProps) {
  const colsClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";

  if (isLoading) {
    return (
      <div className={`grid gap-4 ${colsClass}`}>
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-center">
        <PackageSearch size={40} className="text-foreground-muted" />
        <p className="font-display text-lg font-medium">No products found</p>
        <p className="text-sm text-foreground-muted">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className={`grid gap-4 ${colsClass}`}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
