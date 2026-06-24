"use client";

import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";
import {
  useDashboardOverview,
  useSalesOverTime,
  useOrderStatusBreakdown,
} from "@/hooks/useDashboard";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesLineChart, OrderStatusPieChart } from "@/components/dashboard/Charts";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatCurrency } from "@/lib/utils";

const STATUS_COLORS = ["#F2A33D", "#1E8E5A", "#161A2E", "#C83A3A", "#C98A1C", "#5B5F78"];

export function DashboardOverviewContent({ title, subtitle }: { title: string; subtitle: string }) {
  const { data: overview, isLoading } = useDashboardOverview();
  const { data: sales, isLoading: salesLoading } = useSalesOverTime();
  const { data: statusBreakdown, isLoading: statusLoading } = useOrderStatusBreakdown();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-foreground-muted">{subtitle}</p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-28 rounded-lg" />)
        ) : (
          <>
            <StatCard icon={DollarSign} label="Total revenue" value={formatCurrency(overview?.totalRevenue ?? 0)} />
            <StatCard icon={ShoppingCart} label="Total orders" value={String(overview?.totalOrders ?? 0)} />
            <StatCard icon={Package} label="Total products" value={String(overview?.totalProducts ?? 0)} />
            <StatCard icon={Users} label="Total users" value={String(overview?.totalUsers ?? 0)} />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-surface-border bg-surface p-5">
          <h2 className="mb-3 font-display font-semibold">Revenue &amp; orders (last 14 days)</h2>
          {salesLoading ? <Skeleton className="h-72 w-full" /> : <SalesLineChart data={sales ?? []} />}
        </div>
        <div className="rounded-lg border border-surface-border bg-surface p-5">
          <h2 className="mb-3 font-display font-semibold">Orders by status</h2>
          {statusLoading ? (
            <Skeleton className="h-60 w-full" />
          ) : (
            <OrderStatusPieChart data={statusBreakdown ?? []} />
          )}
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            {statusBreakdown?.map((s, i) => (
              <div key={s._id} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLORS[i % STATUS_COLORS.length] }} />
                <span className="capitalize text-foreground-muted">
                  {s._id} ({s.count})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
