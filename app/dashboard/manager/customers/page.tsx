import { CustomersManager } from "@/components/dashboard/CustomersManager";

export default function ManagerCustomersPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Customers</h1>
      <p className="mt-1 text-sm text-foreground-muted">Browse registered customers.</p>
      <div className="mt-6">
        <CustomersManager />
      </div>
    </div>
  );
}
