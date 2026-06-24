import { type ReactNode } from "react";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import { Inbox } from "lucide-react";

export interface Column<T> {
  header: string;
  accessor: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data?: T[];
  isLoading?: boolean;
  rowKey: (row: T) => string;
  emptyMessage?: string;
}

export function DataTable<T>({ columns, data, isLoading, rowKey, emptyMessage }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-surface-border bg-surface">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-border bg-background-tint text-left">
            {columns.map((col) => (
              <th key={col.header} className="whitespace-nowrap px-4 py-3 font-semibold">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {isLoading &&
            Array.from({ length: 5 }, (_, i) => <TableRowSkeleton key={i} cols={columns.length} />)}

          {!isLoading && (!data || data.length === 0) && (
            <tr>
              <td colSpan={columns.length} className="py-12 text-center text-foreground-muted">
                <Inbox size={28} className="mx-auto mb-2" />
                {emptyMessage ?? "No records found"}
              </td>
            </tr>
          )}

          {!isLoading &&
            data?.map((row) => (
              <tr key={rowKey(row)} className="hover:bg-background-tint/50">
                {columns.map((col) => (
                  <td key={col.header} className={`px-4 py-3 ${col.className ?? ""}`}>
                    {col.accessor(row)}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
