"use client";

import { useSalesOverTime, useTopCategories } from "@/hooks/useDashboard";
import { useCategories } from "@/hooks/useCategories";
import { SalesLineChart, TopCategoriesBarChart } from "@/components/dashboard/Charts";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatCurrency } from "@/lib/utils";

export function ReportsContent() {
  const { data: sales, isLoading: salesLoading } = useSalesOverTime();
  const { data: topCategories, isLoading: topCatLoading } = useTopCategories();
  const { data: categories } = useCategories();

  const totalRevenue = sales?.reduce((sum, s) => sum + s.revenue, 0) ?? 0;
  const totalOrders = sales?.reduce((sum, s) => sum + s.orders, 0) ?? 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-surface-border bg-surface p-5">
          <p className="text-sm text-foreground-muted">Revenue (14 days)</p>
          <p className="price-tag mt-1 text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
        </div>
        <div className="rounded-lg border border-surface-border bg-surface p-5">
          <p className="text-sm text-foreground-muted">Orders (14 days)</p>
          <p className="price-tag mt-1 text-2xl font-bold">{totalOrders}</p>
        </div>
        <div className="rounded-lg border border-surface-border bg-surface p-5">
          <p className="text-sm text-foreground-muted">Avg. order value</p>
          <p className="price-tag mt-1 text-2xl font-bold">
            {formatCurrency(totalOrders > 0 ? totalRevenue / totalOrders : 0)}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-3 font-display font-semibold">Revenue trend</h2>
        {salesLoading ? <Skeleton className="h-72 w-full" /> : <SalesLineChart data={sales ?? []} />}
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-3 font-display font-semibold">Top categories by units sold</h2>
        {topCatLoading ? (
          <Skeleton className="h-72 w-full" />
        ) : (
          <TopCategoriesBarChart data={topCategories ?? []} categories={categories ?? []} />
        )}
      </div>
    </div>
  );
}
