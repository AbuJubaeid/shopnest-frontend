import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  trend?: { value: string; positive: boolean };
}

export function StatCard({ icon: Icon, label, value, trend }: StatCardProps) {
  return (
    <div className="rounded-lg border border-surface-border bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/15 text-ink">
          <Icon size={18} />
        </span>
        {trend && (
          <span className={cn("text-xs font-semibold", trend.positive ? "text-emerald" : "text-danger")}>
            {trend.positive ? "+" : ""}
            {trend.value}
          </span>
        )}
      </div>
      <p className="price-tag mt-4 text-2xl font-bold">{value}</p>
      <p className="mt-1 text-sm text-foreground-muted">{label}</p>
    </div>
  );
}
