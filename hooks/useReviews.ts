"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { toast } from "@/store/toast.store";
import type { ApiResponse, Review } from "@/types";

export function useReviews(productId: string | undefined) {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Review[]>>(`/reviews/${productId}`);
      return res.data.data;
    },
    enabled: !!productId,
  });
}

export function useCreateReview(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { rating: number; title?: string; comment: string }) => {
      const res = await api.post<ApiResponse<Review>>(`/reviews/${productId}`, data);
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews", productId] });
      qc.invalidateQueries({ queryKey: ["product"] });
      toast.success("Review submitted — thanks for the feedback!");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useDeleteReview(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/reviews/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews", productId] }),
  });
}
