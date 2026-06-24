"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import type { ApiResponse, CartItem } from "@/types";

export function useCart() {
  const isAuthed = useAuthStore((s) => s.status === "authenticated");
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<CartItem[]>>("/cart");
      return res.data.data;
    },
    enabled: isAuthed,
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, quantity = 1 }: { productId: string; quantity?: number }) => {
      const res = await api.post<ApiResponse<CartItem[]>>("/cart", { productId, quantity });
      return res.data.data;
    },
    onSuccess: (data) => {
      qc.setQueryData(["cart"], data);
      toast.success("Added to cart");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useUpdateCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, quantity }: { productId: string; quantity: number }) => {
      const res = await api.patch<ApiResponse<CartItem[]>>(`/cart/${productId}`, { quantity });
      return res.data.data;
    },
    onSuccess: (data) => qc.setQueryData(["cart"], data),
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: string) => {
      const res = await api.delete<ApiResponse<CartItem[]>>(`/cart/${productId}`);
      return res.data.data;
    },
    onSuccess: (data) => {
      qc.setQueryData(["cart"], data);
      toast.info("Removed from cart");
    },
  });
}

export function useClearCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.delete("/cart");
    },
    onSuccess: () => qc.setQueryData(["cart"], []),
  });
}
