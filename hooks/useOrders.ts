"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axiosClient";
import type { ApiResponse, Order, OrderStatus, ShippingAddress } from "@/types";

export interface CheckoutInput {
  items: { product: string; quantity: number }[];
  shippingAddress: ShippingAddress;
  paymentMethod: "card" | "cod" | "paypal";
  couponCode?: string;
}

export function useMyOrders() {
  return useQuery({
    queryKey: ["orders", "mine"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Order[]>>("/orders/my-orders");
      return res.data.data;
    },
  });
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Order>>(`/orders/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useAllOrders(params: { page?: number; status?: OrderStatus } = {}) {
  return useQuery({
    queryKey: ["orders", "all", params],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Order[]>>("/orders", { params });
      return { orders: res.data.data, meta: res.data.meta };
    },
  });
}

export function useCheckout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CheckoutInput) => {
      const res = await api.post<ApiResponse<Order>>("/orders", data);
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      qc.setQueryData(["cart"], []);
    },
  });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
      note,
    }: {
      id: string;
      status: OrderStatus;
      note?: string;
    }) => {
      const res = await api.patch<ApiResponse<Order>>(`/orders/${id}/status`, { status, note });
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}
