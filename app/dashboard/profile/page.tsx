"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthStore } from "@/store/auth.store";
import { useUpdateProfile } from "@/hooks/useUsers";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  avatar: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip: z.string().optional(),
  country: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user } = useAuthStore();
  const updateProfile = useUpdateProfile();

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      avatar: user?.avatar ?? "",
      street: user?.address?.street ?? "",
      city: user?.address?.city ?? "",
      state: user?.address?.state ?? "",
      zip: user?.address?.zip ?? "",
      country: user?.address?.country ?? "",
    },
  });

  function onSubmit(values: FormValues) {
    updateProfile.mutate({
      name: values.name,
      phone: values.phone,
      avatar: values.avatar || undefined,
      address: {
        street: values.street,
        city: values.city,
        state: values.state,
        zip: values.zip,
        country: values.country,
      },
    });
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Profile</h1>
      <p className="mt-1 text-sm text-foreground-muted">Update your personal information.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 max-w-xl space-y-5 rounded-lg border border-surface-border bg-surface p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 font-display text-xl font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <Input label="Avatar URL" placeholder="https://…" error={errors.avatar?.message} {...register("avatar")} className="flex-1" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" error={errors.name?.message} {...register("name")} />
          <Input label="Email" value={user?.email ?? ""} disabled />
          <Input label="Phone" {...register("phone")} />
          <Input label="Country" {...register("country")} />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Shipping address</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Street" className="sm:col-span-2" {...register("street")} />
            <Input label="City" {...register("city")} />
            <Input label="State / Province" {...register("state")} />
            <Input label="ZIP / Postal code" {...register("zip")} />
          </div>
        </div>

        <Button type="submit" isLoading={updateProfile.isPending}>
          Save changes
        </Button>
      </form>
    </div>
  );
}
