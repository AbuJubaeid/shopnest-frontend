import type { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <div className="mt-16">
      <h2 className="mb-5 font-display text-xl font-bold">You may also like</h2>
      <ProductGrid products={products} />
    </div>
  );
}
