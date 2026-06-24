import { ProductsManager } from "@/components/dashboard/ProductsManager";

export default function AdminProductsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Products</h1>
      <p className="mt-1 text-sm text-foreground-muted">Manage your full product catalog.</p>
      <div className="mt-6">
        <ProductsManager canDelete />
      </div>
    </div>
  );
}
