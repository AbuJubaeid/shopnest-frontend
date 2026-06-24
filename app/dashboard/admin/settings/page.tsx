import { CouponsManager } from "@/components/dashboard/CouponsManager";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-foreground-muted">Store-wide configuration and promotions.</p>
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-1 font-display font-semibold">Coupons</h2>
        <p className="mb-4 text-sm text-foreground-muted">
          Create and manage discount codes available at checkout.
        </p>
        <CouponsManager />
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-1 font-display font-semibold">Store Information</h2>
        <p className="text-sm text-foreground-muted">
          ShopNest is running in demo mode. Connect a payment provider and production database to
          take this store live — see the project README for deployment steps.
        </p>
      </div>
    </div>
  );
}
