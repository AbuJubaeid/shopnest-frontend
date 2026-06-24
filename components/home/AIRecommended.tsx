"use client";

import Link from "next/link";
import { useRecommendations } from "@/hooks/useAI";
import { useAuthStore } from "@/store/auth.store";
import { useFeaturedProducts } from "@/hooks/useProducts";
import { Section } from "./Section";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";

export function AIRecommended() {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  const { data: recs, isLoading } = useRecommendations();
  const { data: fallback, isLoading: fallbackLoading } = useFeaturedProducts();

  if (!isAuthed) {
    return (
      <Section
        eyebrow="AI Powered"
        title="Picks we think you'll love"
        description="Sign in and we'll personalize this section to your taste — for now, here are some customer favorites."
      >
        <ProductGrid products={fallback} isLoading={fallbackLoading} />
        <div className="mt-7 text-center">
          <Link href="/login">
            <Button variant="outline">Sign in for personalized picks</Button>
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <Section
      eyebrow="AI Powered"
      title="Recommended for you"
      description="Based on your browsing, wishlist, and order history."
      tint
    >
      <ProductGrid products={recs} isLoading={isLoading} />
    </Section>
  );
}
