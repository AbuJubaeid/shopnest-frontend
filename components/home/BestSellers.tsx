"use client";

import { useBestSellers } from "@/hooks/useProducts";
import { Section } from "./Section";
import { ProductGrid } from "@/components/product/ProductGrid";

export function BestSellers() {
  const { data, isLoading } = useBestSellers();
  return (
    <Section
      eyebrow="Customer favorites"
      title="Best sellers"
      description="The products our customers reorder the most."
      viewAllHref="/products"
      tint
    >
      <ProductGrid products={data} isLoading={isLoading} />
    </Section>
  );
}
