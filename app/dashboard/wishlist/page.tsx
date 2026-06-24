"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { ProductGrid } from "@/components/product/ProductGrid";

export default function WishlistPage() {
  const { data: wishlist, isLoading } = useWishlist();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">My Wishlist</h1>
      <p className="mt-1 text-sm text-foreground-muted">Items you&apos;ve saved for later.</p>

      <div className="mt-6">
        {!isLoading && (!wishlist || wishlist.length === 0) ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-surface-border bg-surface py-16 text-center">
            <Heart size={32} className="text-foreground-muted" />
            <p className="font-medium">Your wishlist is empty</p>
            <p className="text-sm text-foreground-muted">Tap the heart icon on any product to save it here.</p>
          </div>
        ) : (
          <ProductGrid products={wishlist} isLoading={isLoading} />
        )}
      </div>
    </div>
  );
}
