"use client";

import Link from "next/link";
import { Package, Heart, Sparkles, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useMyOrders } from "@/hooks/useOrders";
import { useWishlist } from "@/hooks/useWishlist";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function UserDashboardPage() {
  const { user } = useAuthStore();
  const { data: orders, isLoading: ordersLoading } = useMyOrders();
  const { data: wishlist } = useWishlist();

  const totalSpent = orders?.reduce((sum, o) => sum + o.total, 0) ?? 0;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Welcome back, {user?.name.split(" ")[0]} 👋</h1>
      <p className="mt-1 text-sm text-foreground-muted">Here&apos;s what&apos;s happening with your account.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard icon={Package} label="Total orders" value={String(orders?.length ?? 0)} />
        <StatCard icon={Heart} label="Wishlist items" value={String(wishlist?.length ?? 0)} />
        <StatCard icon={Sparkles} label="Total spent" value={formatCurrency(totalSpent)} />
      </div>

      <div className="mt-8 rounded-lg border border-surface-border bg-surface p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display font-semibold">Recent orders</h2>
          <Link href="/dashboard/orders" className="flex items-center gap-1 text-sm font-medium text-accent">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {ordersLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : !orders || orders.length === 0 ? (
          <p className="py-6 text-center text-sm text-foreground-muted">
            No orders yet.{" "}
            <Link href="/products" className="font-medium text-accent">
              Start shopping
            </Link>
          </p>
        ) : (
          <div className="divide-y divide-surface-border">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium">#{order.orderNumber}</p>
                  <p className="text-xs text-foreground-muted">{formatDate(order.createdAt)}</p>
                </div>
                <Badge variant={order.status === "delivered" ? "success" : "outline"} className="capitalize">
                  {order.status}
                </Badge>
                <span className="price-tag font-semibold">{formatCurrency(order.total)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
