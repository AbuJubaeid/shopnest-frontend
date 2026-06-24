"use client";

import { Sparkles } from "lucide-react";
import { useRecommendations } from "@/hooks/useAI";
import { ProductGrid } from "@/components/product/ProductGrid";

export default function RecommendationsPage() {
  const { data, isLoading } = useRecommendations();

  return (
    <div>
      <div className="flex items-center gap-2">
        <Sparkles size={20} className="text-accent" />
        <h1 className="font-display text-2xl font-bold">Recommended for you</h1>
      </div>
      <p className="mt-1 text-sm text-foreground-muted">
        Personalized picks based on your browsing, wishlist, and order history.
      </p>

      <div className="mt-6">
        <ProductGrid products={data} isLoading={isLoading} />
      </div>
    </div>
  );
}
