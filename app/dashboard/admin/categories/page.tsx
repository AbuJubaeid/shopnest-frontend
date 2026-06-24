import { CategoriesManager } from "@/components/dashboard/CategoriesManager";

export default function AdminCategoriesPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Categories</h1>
      <p className="mt-1 text-sm text-foreground-muted">Organize the catalog into shoppable categories.</p>
      <div className="mt-6">
        <CategoriesManager />
      </div>
    </div>
  );
}
