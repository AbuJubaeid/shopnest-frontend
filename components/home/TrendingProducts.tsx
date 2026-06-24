"use client";

import { useTrendingProducts } from "@/hooks/useProducts";
import { Section } from "./Section";
import { ProductGrid } from "@/components/product/ProductGrid";

export function TrendingProducts() {
  const { data, isLoading } = useTrendingProducts();
  return (
    <Section
      eyebrow="Hot right now"
      title="Trending products"
      description="What everyone's adding to cart this week."
      viewAllHref="/products?sort=rating"
    >
      <ProductGrid products={data} isLoading={isLoading} />
    </Section>
  );
}
