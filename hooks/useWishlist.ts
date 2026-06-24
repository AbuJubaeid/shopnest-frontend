"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import type { ApiResponse, Product } from "@/types";

export function useWishlist() {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  return useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>("/wishlist");
      return res.data.data;
    },
    enabled: isAuthed,
  });
}

export function useToggleWishlist() {
  const qc = useQueryClient();
  const wishlist = qc.getQueryData<Product[]>(["wishlist"]) ?? [];

  return useMutation({
    mutationFn: async (productId: string) => {
      const alreadySaved = (qc.getQueryData<Product[]>(["wishlist"]) ?? []).some(
        (p) => p._id === productId
      );
      if (alreadySaved) {
        const res = await api.delete<ApiResponse<Product[]>>(`/wishlist/${productId}`);
        return { data: res.data.data, action: "removed" as const };
      }
      const res = await api.post<ApiResponse<Product[]>>("/wishlist", { productId });
      return { data: res.data.data, action: "added" as const };
    },
    onSuccess: ({ data, action }) => {
      qc.setQueryData(["wishlist"], data);
      toast.success(action === "added" ? "Added to wishlist" : "Removed from wishlist");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
    onMutate: () => wishlist,
  });
}
