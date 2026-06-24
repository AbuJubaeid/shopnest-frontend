"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, ChevronDown } from "lucide-react";
import { useMyOrders } from "@/hooks/useOrders";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const STATUS_VARIANT: Record<OrderStatus, "success" | "danger" | "warning" | "outline"> = {
  pending: "outline",
  processing: "warning",
  shipped: "warning",
  delivered: "success",
  cancelled: "danger",
  refunded: "danger",
};

const TRACKING_STEPS: OrderStatus[] = ["pending", "processing", "shipped", "delivered"];

export default function OrdersPage() {
  const { data: orders, isLoading } = useMyOrders();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">My Orders</h1>

      <div className="mt-6 space-y-3">
        {isLoading &&
          Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-20 w-full rounded-lg" />)}

        {!isLoading && (!orders || orders.length === 0) && (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-surface-border bg-surface py-16 text-center">
            <Package size={32} className="text-foreground-muted" />
            <p className="font-medium">No orders yet</p>
            <Link href="/products" className="text-sm font-medium text-accent">
              Start shopping
            </Link>
          </div>
        )}

        {orders?.map((order) => {
          const isOpen = expanded === order._id;
          const stepIndex = TRACKING_STEPS.indexOf(order.status);
          return (
            <div key={order._id} className="rounded-lg border border-surface-border bg-surface">
              <button
                onClick={() => setExpanded(isOpen ? null : order._id)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left"
              >
                <div className="flex items-center gap-4">
                  <Package size={18} className="text-foreground-muted" />
                  <div>
                    <p className="font-medium">#{order.orderNumber}</p>
                    <p className="text-xs text-foreground-muted">
                      {formatDate(order.createdAt)} · {order.items.length} item
                      {order.items.length > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={STATUS_VARIANT[order.status]} className="capitalize">
                    {order.status}
                  </Badge>
                  <span className="price-tag font-semibold">{formatCurrency(order.total)}</span>
                  <ChevronDown size={16} className={cn("transition-transform", isOpen && "rotate-180")} />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-surface-border p-4">
                  {order.status !== "cancelled" && order.status !== "refunded" && (
                    <div className="mb-5 flex items-center">
                      {TRACKING_STEPS.map((step, i) => (
                        <div key={step} className="flex flex-1 items-center last:flex-none">
                          <div className="flex flex-col items-center gap-1">
                            <div
                              className={cn(
                                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                                i <= stepIndex ? "bg-accent text-accent-foreground" : "bg-background-tint text-foreground-muted"
                              )}
                            >
                              {i + 1}
                            </div>
                            <span className="text-[11px] capitalize text-foreground-muted">{step}</span>
                          </div>
                          {i < TRACKING_STEPS.length - 1 && (
                            <div
                              className={cn(
                                "mx-1 h-0.5 flex-1",
                                i < stepIndex ? "bg-accent" : "bg-background-tint"
                              )}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="divide-y divide-surface-border">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between py-2 text-sm">
                        <span className="text-foreground-muted">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="price-tag">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/checkout/success/${order.orderNumber}`}
                    className="mt-3 inline-block text-sm font-medium text-accent"
                  >
                    View invoice →
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
