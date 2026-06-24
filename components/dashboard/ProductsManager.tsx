"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useProducts, useDeleteProduct } from "@/hooks/useProducts";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { ProductFormModal } from "@/components/dashboard/ProductFormModal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";
import { formatCurrency, debounce } from "@/lib/utils";
import { toast } from "@/store/toast.store";
import type { Product } from "@/types";

export function ProductsManager({ canDelete = false }: { canDelete?: boolean }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const { data, isLoading } = useProducts({ page, limit: 10, search: search || undefined });
  const deleteProduct = useDeleteProduct();

  const debouncedSearch = debounce((v: string) => {
    setSearch(v);
    setPage(1);
  }, 400);

  const columns: Column<Product>[] = [
    {
      header: "Product",
      accessor: (p) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-background-tint">
            {p.images[0] && <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />}
          </div>
          <span className="line-clamp-1 font-medium">{p.name}</span>
        </div>
      ),
    },
    { header: "Brand", accessor: (p) => p.brand },
    { header: "Price", accessor: (p) => <span className="price-tag">{formatCurrency(p.price)}</span> },
    {
      header: "Stock",
      accessor: (p) => (
        <Badge variant={p.stock === 0 ? "danger" : p.stock <= 10 ? "warning" : "success"}>{p.stock}</Badge>
      ),
    },
    {
      header: "Status",
      accessor: (p) => (
        <div className="flex gap-1">
          {p.isFeatured && <Badge variant="default">Featured</Badge>}
          {p.isFlashSale && <Badge variant="danger">Flash</Badge>}
        </div>
      ),
    },
    {
      header: "Actions",
      accessor: (p) => (
        <div className="flex gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => {
              setEditing(p);
              setModalOpen(true);
            }}
            aria-label="Edit product"
          >
            <Pencil size={15} />
          </Button>
          {canDelete && (
            <Button
              size="icon"
              variant="ghost"
              className="text-danger hover:bg-danger/10"
              onClick={() => {
                if (confirm(`Delete "${p.name}"? This can't be undone.`)) {
                  deleteProduct.mutate(p._id, { onSuccess: () => toast.success("Product deleted") });
                }
              }}
              aria-label="Delete product"
            >
              <Trash2 size={15} />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" />
          <input
            placeholder="Search products…"
            onChange={(e) => debouncedSearch(e.target.value)}
            className="h-10 w-64 rounded-md border border-surface-border bg-surface pl-9 pr-3 text-sm"
          />
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Add Product
        </Button>
      </div>

      <DataTable columns={columns} data={data?.products} isLoading={isLoading} rowKey={(p) => p._id} />

      {data?.meta?.totalPages && data.meta.totalPages > 1 && (
        <div className="mt-5">
          <Pagination page={page} totalPages={data.meta.totalPages as number} onChange={setPage} />
        </div>
      )}

      <ProductFormModal open={modalOpen} onClose={() => setModalOpen(false)} product={editing} />
    </div>
  );
}
