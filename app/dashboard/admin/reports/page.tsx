import { ReportsContent } from "@/components/dashboard/ReportsContent";

export default function AdminReportsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Reports</h1>
      <p className="mt-1 text-sm text-foreground-muted">Store-wide sales trends and category performance.</p>
      <div className="mt-6">
        <ReportsContent />
      </div>
    </div>
  );
}
