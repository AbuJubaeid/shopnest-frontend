"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { toast } from "@/store/toast.store";
import type { ApiResponse, Coupon } from "@/types";

export function useValidateCoupon() {
  return useMutation({
    mutationFn: async (code: string) => {
      const res = await api.get<ApiResponse<Coupon>>(`/coupons/validate/${code}`);
      return res.data.data;
    },
  });
}

export function useCoupons() {
  return useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Coupon[]>>("/coupons");
      return res.data.data;
    },
  });
}

export interface CouponFormInput {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minPurchase?: number;
  maxDiscount?: number;
  usageLimit?: number;
  expiresAt: string;
  isActive?: boolean;
}

export function useCreateCoupon() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CouponFormInput) => {
      const res = await api.post<ApiResponse<Coupon>>("/coupons", data);
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["coupons"] });
      toast.success("Coupon created");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useUpdateCoupon() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CouponFormInput> }) => {
      const res = await api.patch<ApiResponse<Coupon>>(`/coupons/${id}`, data);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}

export function useDeleteCoupon() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/coupons/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}
