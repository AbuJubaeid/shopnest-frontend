"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useCategories, useDeleteCategory } from "@/hooks/useCategories";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { CategoryFormModal } from "@/components/dashboard/CategoryFormModal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/store/toast.store";
import type { Category } from "@/types";

export function CategoriesManager() {
  const { data: categories, isLoading } = useCategories();
  const deleteCategory = useDeleteCategory();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const columns: Column<Category>[] = [
    {
      header: "Category",
      accessor: (c) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-background-tint">
            {c.image && <Image src={c.image} alt={c.name} fill sizes="40px" className="object-cover" />}
          </div>
          <span className="font-medium">{c.name}</span>
        </div>
      ),
    },
    {
      header: "Description",
      accessor: (c) => <span className="line-clamp-1 text-foreground-muted">{c.description || "—"}</span>,
    },
    {
      header: "Featured",
      accessor: (c) => <Badge variant={c.isFeatured ? "success" : "outline"}>{c.isFeatured ? "Yes" : "No"}</Badge>,
    },
    {
      header: "Actions",
      accessor: (c) => (
        <div className="flex gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => {
              setEditing(c);
              setModalOpen(true);
            }}
            aria-label="Edit category"
          >
            <Pencil size={15} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="text-danger hover:bg-danger/10"
            onClick={() => {
              if (confirm(`Delete "${c.name}"? Products in this category will be unaffected.`)) {
                deleteCategory.mutate(c._id, { onSuccess: () => toast.success("Category deleted") });
              }
            }}
            aria-label="Delete category"
          >
            <Trash2 size={15} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Add Category
        </Button>
      </div>
      <DataTable columns={columns} data={categories} isLoading={isLoading} rowKey={(c) => c._id} />
      <CategoryFormModal open={modalOpen} onClose={() => setModalOpen(false)} category={editing} />
    </div>
  );
}
