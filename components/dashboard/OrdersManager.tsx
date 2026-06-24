"use client";

import { useState } from "react";
import { useAllOrders, useUpdateOrderStatus } from "@/hooks/useOrders";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Select } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";

const STATUSES: OrderStatus[] = ["pending", "processing", "shipped", "delivered", "cancelled", "refunded"];
const STATUS_VARIANT: Record<OrderStatus, "success" | "danger" | "warning" | "outline"> = {
  pending: "outline",
  processing: "warning",
  shipped: "warning",
  delivered: "success",
  cancelled: "danger",
  refunded: "danger",
};

export function OrdersManager() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<OrderStatus | "">("");
  const { data, isLoading } = useAllOrders({ page, status: status || undefined });
  const updateStatus = useUpdateOrderStatus();

  const columns: Column<Order>[] = [
    { header: "Order #", accessor: (o) => <span className="font-medium">#{o.orderNumber}</span> },
    {
      header: "Customer",
      accessor: (o) => (typeof o.user === "string" ? o.user : o.user.name),
    },
    { header: "Date", accessor: (o) => formatDate(o.createdAt) },
    { header: "Items", accessor: (o) => o.items.length },
    { header: "Total", accessor: (o) => <span className="price-tag">{formatCurrency(o.total)}</span> },
    {
      header: "Status",
      accessor: (o) => (
        <div className="flex items-center gap-2">
          <Badge variant={STATUS_VARIANT[o.status]} className="capitalize">
            {o.status}
          </Badge>
          <Select
            value={o.status}
            onChange={(e) => updateStatus.mutate({ id: o._id, status: e.target.value as OrderStatus })}
            className="h-9 w-32 text-xs"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
      ),
    },
    {
      header: "Payment",
      accessor: (o) => (
        <Badge variant={o.paymentStatus === "paid" ? "success" : "outline"} className="capitalize">
          {o.paymentStatus}
        </Badge>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Select value={status} onChange={(e) => { setStatus(e.target.value as OrderStatus | ""); setPage(1); }} className="w-48">
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </Select>
      </div>
      <DataTable columns={columns} data={data?.orders} isLoading={isLoading} rowKey={(o) => o._id} />
      {data?.meta?.totalPages && data.meta.totalPages > 1 && (
        <div className="mt-5">
          <Pagination page={page} totalPages={data.meta.totalPages as number} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
