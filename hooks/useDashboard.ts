"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axiosClient";
import type { ApiResponse, DashboardOverview, SalesPoint, StatusBreakdown, TopCategory } from "@/types";

export function useDashboardOverview() {
  return useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<DashboardOverview>>("/dashboard/overview");
      return res.data.data;
    },
  });
}

export function useSalesOverTime() {
  return useQuery({
    queryKey: ["dashboard", "sales-over-time"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<SalesPoint[]>>("/dashboard/sales-over-time");
      return res.data.data;
    },
  });
}

export function useOrderStatusBreakdown() {
  return useQuery({
    queryKey: ["dashboard", "order-status-breakdown"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<StatusBreakdown[]>>("/dashboard/order-status-breakdown");
      return res.data.data;
    },
  });
}

export function useTopCategories() {
  return useQuery({
    queryKey: ["dashboard", "top-categories"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<TopCategory[]>>("/dashboard/top-categories");
      return res.data.data;
    },
  });
}
