"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Minus, Plus, ShoppingCart, Heart, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { useProduct, useRelatedProducts } from "@/hooks/useProducts";
import { useReviews } from "@/hooks/useReviews";
import { useAddToCart } from "@/hooks/useCart";
import { useWishlist, useToggleWishlist } from "@/hooks/useWishlist";
import { useAuthStore } from "@/store/auth.store";
import { ProductGallery } from "@/components/product/ProductGallery";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ReviewList } from "@/components/product/ReviewList";
import { ReviewForm } from "@/components/product/ReviewForm";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { cn } from "@/lib/utils";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(params.slug);
  const { data: related } = useRelatedProducts(params.slug);
  const { data: reviews } = useReviews(product?._id);
  const addToCart = useAddToCart();
  const { data: wishlist } = useWishlist();
  const toggleWishlist = useToggleWishlist();
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<"overview" | "specs" | "reviews">("overview");

  if (isLoading) {
    return (
      <div className="container-shop grid gap-10 py-10 md:grid-cols-2">
        <Skeleton className="aspect-square rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-shop py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-foreground-muted">
          This product may have been removed or the link is incorrect.
        </p>
      </div>
    );
  }

  const isSaved = wishlist?.some((p) => p._id === product._id);
  const category = typeof product.category === "string" ? null : product.category;
  const outOfStock = product.stock <= 0;

  return (
    <div className="container-shop py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          {category && (
            <span className="text-xs font-semibold uppercase tracking-wide text-accent">
              {category.name}
            </span>
          )}
          <h1 className="mt-1.5 font-display text-2xl font-bold leading-snug md:text-3xl">
            {product.name}
          </h1>
          <div className="mt-2 flex items-center gap-3">
            <Rating value={product.ratingAverage} count={product.ratingCount} size={16} />
            <span className="text-sm text-foreground-muted">Brand: {product.brand}</span>
          </div>

          <div className="mt-5">
            <Price price={product.price} discountPrice={product.discountPrice} size="xl" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
            {product.shortSummary || product.description.slice(0, 180)}
          </p>

          <div className="mt-4 flex items-center gap-2">
            {outOfStock ? (
              <Badge variant="danger">Out of stock</Badge>
            ) : product.stock <= 10 ? (
              <Badge variant="warning">Only {product.stock} left in stock</Badge>
            ) : (
              <Badge variant="success">In stock</Badge>
            )}
            {product.isFlashSale && <Badge variant="danger">Flash Sale</Badge>}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-md border border-surface-border">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center text-foreground-muted hover:text-foreground"
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="flex h-11 w-11 items-center justify-center text-foreground-muted hover:text-foreground"
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1"
              disabled={outOfStock}
              isLoading={addToCart.isPending}
              onClick={() => addToCart.mutate({ productId: product._id, quantity })}
            >
              <ShoppingCart size={17} /> Add to Cart
            </Button>
            <button
              onClick={() => isAuthed && toggleWishlist.mutate(product._id)}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-md border border-surface-border",
                isSaved ? "text-danger" : "text-foreground-muted hover:text-danger"
              )}
              aria-label="Toggle wishlist"
            >
              <Heart size={18} className={isSaved ? "fill-current" : ""} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-surface-border pt-5 text-xs text-foreground-muted">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Truck size={18} className="text-accent" /> Free shipping over $40
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <ShieldCheck size={18} className="text-accent" /> Secure checkout
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <RotateCcw size={18} className="text-accent" /> 30-day returns
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex gap-6 border-b border-surface-border">
          {(["overview", "specs", "reviews"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "border-b-2 pb-3 text-sm font-medium capitalize transition-colors",
                tab === t ? "border-accent text-foreground" : "border-transparent text-foreground-muted"
              )}
            >
              {t === "reviews" ? `Reviews (${reviews?.length ?? 0})` : t}
            </button>
          ))}
        </div>

        <div className="py-7">
          {tab === "overview" && (
            <p className="max-w-3xl whitespace-pre-line text-sm leading-relaxed text-foreground-muted">
              {product.description}
            </p>
          )}
          {tab === "specs" && (
            <dl className="max-w-2xl divide-y divide-surface-border">
              {product.specifications.map((spec) => (
                <div key={spec.key} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-foreground-muted">{spec.key}</dt>
                  <dd className="text-right font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab === "reviews" && (
            <div className="grid gap-8 md:grid-cols-[1fr_360px]">
              <ReviewList reviews={reviews ?? []} />
              {isAuthed ? (
                <ReviewForm productId={product._id} />
              ) : (
                <div className="rounded-lg border border-surface-border bg-background-tint p-5 text-sm text-foreground-muted">
                  Please sign in to leave a review.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <RelatedProducts products={related ?? []} />
    </div>
  );
}
