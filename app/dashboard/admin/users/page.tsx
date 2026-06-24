import { UsersManager } from "@/components/dashboard/UsersManager";

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Users</h1>
      <p className="mt-1 text-sm text-foreground-muted">Manage roles and accounts across the platform.</p>
      <div className="mt-6">
        <UsersManager />
      </div>
    </div>
  );
}
