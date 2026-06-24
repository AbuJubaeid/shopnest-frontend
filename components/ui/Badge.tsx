import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "danger" | "warning" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-accent/15 text-ink",
  success: "bg-emerald-soft text-emerald",
  danger: "bg-danger/10 text-danger",
  warning: "bg-warning/10 text-warning",
  outline: "border border-surface-border text-foreground-muted",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
