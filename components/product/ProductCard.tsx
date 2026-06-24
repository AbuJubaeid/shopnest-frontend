"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { useAuthStore } from "@/store/auth.store";
import { useWishlist, useToggleWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  const { data: wishlist } = useWishlist();
  const toggleWishlist = useToggleWishlist();
  const isSaved = wishlist?.some((p) => p._id === product._id);
  const category = typeof product.category === "string" ? null : product.category;
  const outOfStock = product.stock <= 0;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-surface-border bg-surface shadow-card transition-shadow hover:shadow-pop">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-background-tint">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1.5">
          {product.isFlashSale && <Badge variant="danger">Flash Sale</Badge>}
          {outOfStock && <Badge variant="outline">Out of stock</Badge>}
        </div>
      </Link>

      <button
        onClick={() => isAuthed && toggleWishlist.mutate(product._id)}
        aria-label="Toggle wishlist"
        className={cn(
          "absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 shadow-card transition-colors",
          isSaved ? "text-danger" : "text-foreground-muted hover:text-danger"
        )}
      >
        <Heart size={16} className={isSaved ? "fill-current" : ""} />
      </button>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        {category && (
          <span className="text-xs font-medium uppercase tracking-wide text-foreground-muted">
            {category.name}
          </span>
        )}
        <Link href={`/product/${product.slug}`} className="line-clamp-2 font-medium leading-snug hover:text-accent">
          {product.name}
        </Link>
        <Rating value={product.ratingAverage} count={product.ratingCount} />
        <div className="mt-auto pt-1">
          <Price price={product.price} discountPrice={product.discountPrice} size="sm" />
        </div>
      </div>
    </div>
  );
}
