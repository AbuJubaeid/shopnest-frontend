"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { useCoupons, useCreateCoupon, useDeleteCoupon } from "@/hooks/useCoupon";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { toast } from "@/store/toast.store";
import { getErrorMessage } from "@/lib/axiosClient";
import type { Coupon } from "@/types";

const schema = z.object({
  code: z.string().min(3, "At least 3 characters"),
  type: z.enum(["percentage", "fixed"]),
  value: z.coerce.number().positive(),
  minPurchase: z.coerce.number().min(0).optional(),
  maxDiscount: z.coerce.number().positive().optional(),
  usageLimit: z.coerce.number().int().positive().optional(),
  expiresAt: z.string().min(1, "Required"),
});
type FormValues = z.infer<typeof schema>;

export function CouponsManager() {
  const { data: coupons, isLoading } = useCoupons();
  const createCoupon = useCreateCoupon();
  const deleteCoupon = useDeleteCoupon();
  const [modalOpen, setModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { type: "percentage" } });

  async function onSubmit(values: FormValues) {
    try {
      await createCoupon.mutateAsync({
        ...values,
        expiresAt: new Date(values.expiresAt).toISOString(),
      });
      reset();
      setModalOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  const columns: Column<Coupon>[] = [
    { header: "Code", accessor: (c) => <span className="font-mono font-semibold">{c.code}</span> },
    {
      header: "Discount",
      accessor: (c) => (c.type === "percentage" ? `${c.value}%` : `$${c.value}`),
    },
    { header: "Min. purchase", accessor: (c) => `$${c.minPurchase}` },
    { header: "Used", accessor: (c) => `${c.usedCount} / ${c.usageLimit}` },
    { header: "Expires", accessor: (c) => formatDate(c.expiresAt) },
    {
      header: "Status",
      accessor: (c) => (
        <Badge variant={c.isActive && new Date(c.expiresAt) > new Date() ? "success" : "outline"}>
          {c.isActive && new Date(c.expiresAt) > new Date() ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      header: "",
      accessor: (c) => (
        <Button
          size="icon"
          variant="ghost"
          className="text-danger hover:bg-danger/10"
          onClick={() => confirm(`Delete coupon "${c.code}"?`) && deleteCoupon.mutate(c._id)}
          aria-label="Delete coupon"
        >
          <Trash2 size={15} />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Create Coupon
        </Button>
      </div>
      <DataTable columns={columns} data={coupons} isLoading={isLoading} rowKey={(c) => c._id} emptyMessage="No coupons yet" />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Coupon">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Code" placeholder="SAVE20" error={errors.code?.message} {...register("code")} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Type" {...register("type")}>
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </Select>
            <Input label="Value" type="number" step="0.01" error={errors.value?.message} {...register("value")} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Min purchase ($)" type="number" {...register("minPurchase")} />
            <Input label="Max discount ($, optional)" type="number" {...register("maxDiscount")} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Usage limit" type="number" {...register("usageLimit")} />
            <Input label="Expires on" type="date" error={errors.expiresAt?.message} {...register("expiresAt")} />
          </div>
          <div className="flex justify-end gap-2 border-t border-surface-border pt-4">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={createCoupon.isPending}>
              Create coupon
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
