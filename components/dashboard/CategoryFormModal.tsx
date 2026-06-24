"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useCreateCategory, useUpdateCategory } from "@/hooks/useCategories";
import { toast } from "@/store/toast.store";
import { getErrorMessage } from "@/lib/axiosClient";
import type { Category } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Required"),
  description: z.string().optional(),
  image: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  isFeatured: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

export function CategoryFormModal({
  open,
  onClose,
  category,
}: {
  open: boolean;
  onClose: () => void;
  category?: Category | null;
}) {
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const isEdit = !!category;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      name: category?.name ?? "",
      description: category?.description ?? "",
      image: category?.image ?? "",
      isFeatured: category?.isFeatured ?? false,
    },
  });

  async function onSubmit(values: FormValues) {
    const payload = { ...values, image: values.image || undefined };
    try {
      if (isEdit && category) {
        await updateCategory.mutateAsync({ id: category._id, data: payload });
        toast.success("Category updated");
      } else {
        await createCategory.mutateAsync(payload);
        toast.success("Category created");
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Category" : "Add Category"}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Name" error={errors.name?.message} {...register("name")} />
        <Textarea label="Description" rows={3} {...register("description")} />
        <Input label="Image URL" placeholder="https://…" error={errors.image?.message} {...register("image")} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register("isFeatured")} /> Show on homepage
        </label>
        <div className="flex justify-end gap-2 border-t border-surface-border pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createCategory.isPending || updateCategory.isPending}>
            {isEdit ? "Save changes" : "Create category"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
