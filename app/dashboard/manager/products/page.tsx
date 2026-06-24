import { ProductsManager } from "@/components/dashboard/ProductsManager";

export default function ManagerProductsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Products</h1>
      <p className="mt-1 text-sm text-foreground-muted">
        Add and update product listings. Deleting products is reserved for admins.
      </p>
      <div className="mt-6">
        <ProductsManager canDelete={false} />
      </div>
    </div>
  );
}
