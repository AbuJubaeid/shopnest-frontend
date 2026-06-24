"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import type { ApiResponse, User, UserRole } from "@/types";

export function useAllUsers(params: { page?: number; search?: string; role?: UserRole } = {}) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: async () => {
      const res = await api.get<ApiResponse<User[]>>("/users", { params });
      return { users: res.data.data, meta: res.data.meta };
    },
  });
}

export function useUpdateProfile() {
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: async (data: Partial<Pick<User, "name" | "phone" | "avatar" | "address">>) => {
      const res = await api.patch<ApiResponse<User>>("/users/me", data);
      return res.data.data;
    },
    onSuccess: (user) => {
      setUser(user);
      toast.success("Profile updated");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useUpdateUserRole() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: string; role: UserRole }) => {
      const res = await api.patch<ApiResponse<User>>(`/users/${id}/role`, { role });
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      toast.success("Role updated");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/users/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      toast.success("User removed");
    },
  });
}
