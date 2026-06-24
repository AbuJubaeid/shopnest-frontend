import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}

export function Rating({ value, count, size = 14, className }: RatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: 5 }, (_, i) => {
          const filled = i + 1 <= Math.round(value);
          return (
            <Star
              key={i}
              size={size}
              className={filled ? "fill-marigold text-marigold" : "fill-transparent text-surface-border"}
            />
          );
        })}
      </div>
      {typeof count === "number" && (
        <span className="text-xs text-foreground-muted">({count})</span>
      )}
    </div>
  );
}
