"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import type { ApiResponse, Product } from "@/types";

export interface GeneratedDescription {
  seoDescription: string;
  marketingCopy: string;
  shortSummary: string;
}

export function useGenerateDescription() {
  return useMutation({
    mutationFn: async (input: { productName: string; category: string; features: string[] }) => {
      const res = await api.post<ApiResponse<GeneratedDescription>>(
        "/ai/generate-description",
        input
      );
      return res.data.data;
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useRecommendations() {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  return useQuery({
    queryKey: ["ai", "recommendations"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>("/ai/recommendations");
      return res.data.data;
    },
    enabled: isAuthed,
    staleTime: 5 * 60 * 1000,
  });
}
