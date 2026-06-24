"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Download, Package } from "lucide-react";
import { useOrder } from "@/hooks/useOrders";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function OrderSuccessPage() {
  const params = useParams<{ orderNumber: string }>();
  const { data: order, isLoading } = useOrder(params.orderNumber);

  if (isLoading) {
    return (
      <div className="container-shop space-y-4 py-16">
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container-shop py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Order not found</h1>
      </div>
    );
  }

  return (
    <div className="container-shop max-w-3xl py-12 print:py-0">
      <div className="mb-8 flex flex-col items-center text-center print:hidden">
        <CheckCircle2 size={48} className="text-emerald" />
        <h1 className="mt-4 font-display text-2xl font-bold md:text-3xl">Order placed!</h1>
        <p className="mt-1 text-foreground-muted">
          Thanks for shopping with us — a confirmation has been added to your dashboard.
        </p>
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-surface-border pb-5">
          <div>
            <p className="font-display text-lg font-bold">ShopNest Invoice</p>
            <p className="text-sm text-foreground-muted">Order #{order.orderNumber}</p>
            <p className="text-sm text-foreground-muted">{formatDate(order.createdAt)}</p>
          </div>
          <div className="text-right">
            <Badge variant="success" className="capitalize">
              {order.status}
            </Badge>
            <p className="mt-2 text-sm capitalize text-foreground-muted">
              Payment: {order.paymentMethod} · {order.paymentStatus}
            </p>
          </div>
        </div>

        <div className="grid gap-6 border-b border-surface-border py-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Shipping to
            </p>
            <p className="mt-1.5 text-sm">
              {order.shippingAddress.fullName}
              <br />
              {order.shippingAddress.street}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
              <br />
              {order.shippingAddress.country}
              <br />
              {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        <div className="divide-y divide-surface-border py-2">
          {order.items.map((item) => (
            <div key={item.product} className="flex items-center gap-3 py-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-background-tint">
                {item.image && <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-foreground-muted">Qty {item.quantity}</p>
              </div>
              <span className="price-tag text-sm font-medium">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="ml-auto mt-4 w-full max-w-xs space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground-muted">Subtotal</span>
            <span className="price-tag">{formatCurrency(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald">
              <span>Discount</span>
              <span className="price-tag">-{formatCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-foreground-muted">Shipping</span>
            <span className="price-tag">{formatCurrency(order.shippingFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">Tax</span>
            <span className="price-tag">{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between border-t border-surface-border pt-2 text-base font-semibold">
            <span>Total</span>
            <span className="price-tag">{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3 print:hidden">
        <Button variant="outline" onClick={() => window.print()}>
          <Download size={16} /> Download / Print Invoice
        </Button>
        <Link href="/dashboard/orders">
          <Button>
            <Package size={16} /> Track this order
          </Button>
        </Link>
      </div>
    </div>
  );
}
