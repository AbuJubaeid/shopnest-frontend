"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useCreateReview } from "@/hooks/useReviews";
import { cn } from "@/lib/utils";

const schema = z.object({
  title: z.string().optional(),
  comment: z.string().min(10, "Tell us a bit more — at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

export function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const createReview = useCreateReview(productId);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    createReview.mutate(
      { rating, ...values },
      {
        onSuccess: () => {
          reset();
          setRating(5);
        },
      }
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-lg border border-surface-border bg-surface p-5">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Your rating</label>
        <div className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => {
            const value = i + 1;
            const filled = value <= (hoverRating || rating);
            return (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                onMouseEnter={() => setHoverRating(value)}
                onMouseLeave={() => setHoverRating(0)}
              >
                <Star
                  size={24}
                  className={cn(filled ? "fill-marigold text-marigold" : "text-surface-border")}
                />
              </button>
            );
          })}
        </div>
      </div>
      <Input label="Title (optional)" placeholder="Great quality!" {...register("title")} />
      <Textarea
        label="Your review"
        placeholder="What did you like or dislike about this product?"
        rows={4}
        error={errors.comment?.message}
        {...register("comment")}
      />
      <Button type="submit" isLoading={createReview.isPending}>
        Submit review
      </Button>
    </form>
  );
}
