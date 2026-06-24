import { OrdersManager } from "@/components/dashboard/OrdersManager";

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Orders</h1>
      <p className="mt-1 text-sm text-foreground-muted">All orders across the store.</p>
      <div className="mt-6">
        <OrdersManager />
      </div>
    </div>
  );
}
