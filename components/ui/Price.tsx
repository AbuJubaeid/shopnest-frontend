import { cn } from "@/lib/utils";
import { formatCurrency, discountPercent } from "@/lib/utils";

interface PriceProps {
  price: number;
  discountPrice?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showBadge?: boolean;
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
  xl: "text-3xl md:text-4xl",
};

export function Price({ price, discountPrice, size = "md", className, showBadge = true }: PriceProps) {
  const hasDiscount = !!discountPrice && discountPrice < price;
  const pct = hasDiscount ? discountPercent(price, discountPrice) : 0;

  return (
    <div className={cn("price-tag flex items-baseline gap-2 flex-wrap", className)}>
      <span className={cn("font-semibold", sizeClasses[size])}>
        {formatCurrency(hasDiscount ? discountPrice! : price)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-foreground-muted line-through text-sm">
            {formatCurrency(price)}
          </span>
          {showBadge && (
            <span className="rounded-full bg-danger/10 px-2 py-0.5 text-xs font-semibold text-danger">
              -{pct}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
