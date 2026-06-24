import { BadgeCheck } from "lucide-react";
import type { Review } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { formatDate } from "@/lib/utils";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="py-6 text-sm text-foreground-muted">
        No reviews yet — be the first to share your thoughts on this product.
      </p>
    );
  }

  return (
    <div className="divide-y divide-surface-border">
      {reviews.map((review) => {
        const user = typeof review.user === "string" ? null : review.user;
        return (
          <div key={review._id} className="py-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold">
                  {user?.name?.charAt(0).toUpperCase() ?? "U"}
                </div>
                <div>
                  <p className="text-sm font-semibold">{user?.name ?? "Anonymous"}</p>
                  <Rating value={review.rating} />
                </div>
              </div>
              <span className="text-xs text-foreground-muted">{formatDate(review.createdAt)}</span>
            </div>
            {review.title && <p className="mt-3 font-medium">{review.title}</p>}
            <p className="mt-1 text-sm text-foreground-muted">{review.comment}</p>
            {review.verifiedPurchase && (
              <div className="mt-2 flex items-center gap-1 text-xs text-emerald">
                <BadgeCheck size={13} /> Verified purchase
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
