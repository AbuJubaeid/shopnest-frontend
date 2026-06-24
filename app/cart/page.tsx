"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart, useUpdateCartItem, useRemoveCartItem } from "@/hooks/useCart";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  const { data: cart, isLoading } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  if (!isAuthed) {
    return (
      <div className="container-shop flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <ShoppingBag size={40} className="text-foreground-muted" />
        <h1 className="font-display text-2xl font-bold">Your cart awaits</h1>
        <p className="text-foreground-muted">Sign in to view your cart and continue shopping.</p>
        <Link href="/login?redirect=/cart">
          <Button>Log in</Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container-shop space-y-4 py-10">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="container-shop flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <ShoppingBag size={40} className="text-foreground-muted" />
        <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="text-foreground-muted">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/products">
          <Button>Start shopping</Button>
        </Link>
      </div>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice ?? item.product.price) * item.quantity,
    0
  );

  return (
    <div className="container-shop py-10">
      <h1 className="mb-7 font-display text-2xl font-bold md:text-3xl">Your Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((item) => {
            const unitPrice = item.product.discountPrice ?? item.product.price;
            return (
              <div
                key={item.product._id}
                className="flex gap-4 rounded-lg border border-surface-border bg-surface p-4"
              >
                <Link href={`/product/${item.product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-background-tint">
                  {item.product.images[0] && (
                    <Image src={item.product.images[0]} alt={item.product.name} fill sizes="96px" className="object-cover" />
                  )}
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <Link href={`/product/${item.product.slug}`} className="font-medium hover:text-accent">
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeItem.mutate(item.product._id)}
                      className="text-foreground-muted hover:text-danger"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-md border border-surface-border">
                      <button
                        onClick={() =>
                          updateItem.mutate({
                            productId: item.product._id,
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        }
                        className="flex h-8 w-8 items-center justify-center text-foreground-muted"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateItem.mutate({
                            productId: item.product._id,
                            quantity: Math.min(item.product.stock, item.quantity + 1),
                          })
                        }
                        className="flex h-8 w-8 items-center justify-center text-foreground-muted"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="price-tag font-semibold">
                      {formatCurrency(unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-fit rounded-lg border border-surface-border bg-surface p-5">
          <h2 className="font-display font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-foreground-muted">Subtotal</span>
              <span className="price-tag font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground-muted">Shipping</span>
              <span className="text-foreground-muted">Calculated at checkout</span>
            </div>
          </div>
          <Link href="/checkout" className="mt-5 block">
            <Button className="w-full" size="lg">
              Proceed to Checkout <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
