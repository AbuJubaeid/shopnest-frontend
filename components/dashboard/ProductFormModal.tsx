"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DescriptionGenerator } from "@/components/ai/DescriptionGenerator";
import { useCategories } from "@/hooks/useCategories";
import { useCreateProduct, useUpdateProduct } from "@/hooks/useProducts";
import { toast } from "@/store/toast.store";
import { getErrorMessage } from "@/lib/axiosClient";
import type { Product } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Required"),
  brand: z.string().min(1, "Required"),
  category: z.string().min(1, "Select a category"),
  description: z.string().min(10, "At least 10 characters"),
  shortSummary: z.string().optional(),
  price: z.coerce.number().positive("Must be greater than 0"),
  discountPrice: z.coerce.number().optional(),
  stock: z.coerce.number().int().min(0),
  images: z.string().min(1, "Add at least one image URL"),
  isFeatured: z.boolean().optional(),
  isFlashSale: z.boolean().optional(),
  specifications: z.array(z.object({ key: z.string(), value: z.string() })),
  tags: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  product?: Product | null;
}

export function ProductFormModal({ open, onClose, product }: ProductFormModalProps) {
  const { data: categories } = useCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const isEdit = !!product;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? "",
      brand: product?.brand ?? "",
      category: typeof product?.category === "string" ? product.category : product?.category?._id ?? "",
      description: product?.description ?? "",
      shortSummary: product?.shortSummary ?? "",
      price: product?.price ?? 0,
      discountPrice: product?.discountPrice,
      stock: product?.stock ?? 0,
      images: product?.images?.join(", ") ?? "",
      isFeatured: product?.isFeatured ?? false,
      isFlashSale: product?.isFlashSale ?? false,
      specifications: product?.specifications ?? [{ key: "", value: "" }],
      tags: product?.tags?.join(", ") ?? "",
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "specifications" });
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(values: FormValues) {
    setSubmitting(true);
    const payload = {
      name: values.name,
      brand: values.brand,
      category: values.category,
      description: values.description,
      shortSummary: values.shortSummary,
      price: values.price,
      discountPrice: values.discountPrice || undefined,
      stock: values.stock,
      images: values.images.split(",").map((s) => s.trim()).filter(Boolean),
      specifications: values.specifications.filter((s) => s.key && s.value),
      tags: (values.tags ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      isFeatured: values.isFeatured,
      isFlashSale: values.isFlashSale,
    };
    try {
      if (isEdit && product) {
        await updateProduct.mutateAsync({ id: product._id, data: payload });
        toast.success("Product updated");
      } else {
        await createProduct.mutateAsync(payload);
        toast.success("Product created");
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Product" : "Add Product"} className="max-w-2xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Product name" error={errors.name?.message} {...register("name")} />
          <Input label="Brand" error={errors.brand?.message} {...register("brand")} />
          <Select label="Category" error={errors.category?.message} {...register("category")}>
            <option value="">Select category…</option>
            {categories?.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </Select>
          <Input label="Tags (comma separated)" {...register("tags")} />
          <Input label="Price ($)" type="number" step="0.01" error={errors.price?.message} {...register("price")} />
          <Input label="Discount price ($, optional)" type="number" step="0.01" {...register("discountPrice")} />
          <Input label="Stock" type="number" error={errors.stock?.message} {...register("stock")} />
          <Input label="Image URLs (comma separated)" error={errors.images?.message} {...register("images")} />
        </div>

        <Textarea label="Short summary (optional)" rows={2} {...register("shortSummary")} />
        <Textarea label="Description" rows={4} error={errors.description?.message} {...register("description")} />

        <DescriptionGenerator
          productName={watch("name")}
          category={categories?.find((c) => c._id === watch("category"))?.name ?? ""}
          onApply={(desc) => setValue("description", desc)}
        />

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium">Specifications</label>
            <Button type="button" size="sm" variant="outline" onClick={() => append({ key: "", value: "" })}>
              <Plus size={14} /> Add spec
            </Button>
          </div>
          <div className="space-y-2">
            {fields.map((field, i) => (
              <div key={field.id} className="flex gap-2">
                <Input placeholder="Key (e.g. Material)" {...register(`specifications.${i}.key`)} />
                <Input placeholder="Value (e.g. Cotton)" {...register(`specifications.${i}.value`)} />
                <Button type="button" variant="ghost" size="icon" onClick={() => remove(i)}>
                  <Trash2 size={15} />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-5">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("isFeatured")} /> Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("isFlashSale")} /> Flash sale
          </label>
        </div>

        <div className="flex justify-end gap-2 border-t border-surface-border pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={submitting}>
            {isEdit ? "Save changes" : "Create product"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
