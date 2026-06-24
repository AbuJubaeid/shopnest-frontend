"use client";

import { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { useAllUsers, useUpdateUserRole, useDeleteUser } from "@/hooks/useUsers";
import { useAuthStore } from "@/store/auth.store";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { debounce, formatDate } from "@/lib/utils";
import type { User, UserRole } from "@/types";

const ROLES: UserRole[] = ["user", "manager", "admin"];

export function UsersManager() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const currentUser = useAuthStore((s) => s.user);
  const { data, isLoading } = useAllUsers({ page, search: search || undefined });
  const updateRole = useUpdateUserRole();
  const deleteUser = useDeleteUser();
  const debouncedSearch = debounce((v: string) => {
    setSearch(v);
    setPage(1);
  }, 400);

  const columns: Column<User>[] = [
    {
      header: "User",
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
    {
      header: "Role",
      accessor: (u) => (
        <Select
          value={u.role}
          disabled={u._id === currentUser?._id}
          onChange={(e) => updateRole.mutate({ id: u._id, role: e.target.value as UserRole })}
          className="h-9 w-32 text-xs capitalize"
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </Select>
      ),
    },
    {
      header: "Verified",
      accessor: (u) => <Badge variant={u.isVerified ? "success" : "outline"}>{u.isVerified ? "Yes" : "No"}</Badge>,
    },
    { header: "Joined", accessor: (u) => formatDate(u.createdAt) },
    {
      header: "Actions",
      accessor: (u) => (
        <Button
          size="icon"
          variant="ghost"
          className="text-danger hover:bg-danger/10"
          disabled={u._id === currentUser?._id}
          onClick={() => {
            if (confirm(`Delete user "${u.name}"? This can't be undone.`)) {
              deleteUser.mutate(u._id);
            }
          }}
          aria-label="Delete user"
        >
          <Trash2 size={15} />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="relative mb-4 w-64">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" />
        <input
          placeholder="Search users…"
          onChange={(e) => debouncedSearch(e.target.value)}
          className="h-10 w-full rounded-md border border-surface-border bg-surface pl-9 pr-3 text-sm"
        />
      </div>
      <DataTable columns={columns} data={data?.users} isLoading={isLoading} rowKey={(u) => u._id} />
      {data?.meta?.totalPages && data.meta.totalPages > 1 && (
        <div className="mt-5">
          <Pagination page={page} totalPages={data.meta.totalPages as number} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
