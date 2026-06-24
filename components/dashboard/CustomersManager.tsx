"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useAllUsers } from "@/hooks/useUsers";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Pagination } from "@/components/ui/Pagination";
import { Badge } from "@/components/ui/Badge";
import { debounce, formatDate } from "@/lib/utils";
import type { User } from "@/types";

export function CustomersManager() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isLoading } = useAllUsers({ page, search: search || undefined, role: "user" });
  const debouncedSearch = debounce((v: string) => {
    setSearch(v);
    setPage(1);
  }, 400);

  const columns: Column<User>[] = [
    {
      header: "Customer",
      accessor: (u) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold">
            {u.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium">{u.name}</p>
            <p className="text-xs text-foreground-muted">{u.email}</p>
          </div>
        </div>
      ),
    },
    { header: "Phone", accessor: (u) => u.phone || "—" },
    {
      header: "Verified",
      accessor: (u) => <Badge variant={u.isVerified ? "success" : "outline"}>{u.isVerified ? "Yes" : "No"}</Badge>,
    },
    { header: "Joined", accessor: (u) => formatDate(u.createdAt) },
  ];

  return (
    <div>
      <div className="relative mb-4 w-64">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" />
        <input
          placeholder="Search customers…"
          onChange={(e) => debouncedSearch(e.target.value)}
          className="h-10 w-full rounded-md border border-surface-border bg-surface pl-9 pr-3 text-sm"
        />
      </div>
      <DataTable columns={columns} data={data?.users} isLoading={isLoading} rowKey={(u) => u._id} emptyMessage="No customers found" />
      {data?.meta?.totalPages && data.meta.totalPages > 1 && (
        <div className="mt-5">
          <Pagination page={page} totalPages={data.meta.totalPages as number} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
