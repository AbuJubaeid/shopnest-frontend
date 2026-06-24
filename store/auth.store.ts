"use client";

import { create } from "zustand";
import { useEffect } from "react";
import { api, getErrorMessage } from "@/lib/axiosClient";
import { setSession, clearSession, getAccessToken } from "@/lib/auth";
import type { ApiResponse, User } from "@/types";

interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated";
  error: string | null;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  demoLogin: (role: "user" | "admin" | "manager") => Promise<User>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: "idle",
  error: null,

  setUser: (user) => set({ user, status: user ? "authenticated" : "unauthenticated" }),

  hydrate: async () => {
    const token = getAccessToken();
    if (!token) {
      set({ status: "unauthenticated" });
      return;
    }
    set({ status: "loading" });
    try {
      const res = await api.get<ApiResponse<User>>("/auth/me");
      set({ user: res.data.data, status: "authenticated" });
    } catch {
      clearSession();
      set({ user: null, status: "unauthenticated" });
    }
  },

  login: async (email, password) => {
    set({ status: "loading", error: null });
    try {
      const res = await api.post<ApiResponse<{ user: User; accessToken: string }>>(
        "/auth/login",
        { email, password }
      );
      const { user, accessToken } = res.data.data;
      setSession(accessToken, user.role);
      set({ user, status: "authenticated" });
      return user;
    } catch (err) {
      const message = getErrorMessage(err);
      set({ status: "unauthenticated", error: message });
      throw new Error(message);
    }
  },

  register: async (name, email, password) => {
    set({ status: "loading", error: null });
    try {
      const res = await api.post<ApiResponse<{ user: User; accessToken: string }>>(
        "/auth/register",
        { name, email, password }
      );
      const { user, accessToken } = res.data.data;
      setSession(accessToken, user.role);
      set({ user, status: "authenticated" });
      return user;
    } catch (err) {
      const message = getErrorMessage(err);
      set({ status: "unauthenticated", error: message });
      throw new Error(message);
    }
  },

  demoLogin: async (role) => {
    set({ status: "loading", error: null });
    try {
      const res = await api.post<ApiResponse<{ user: User; accessToken: string }>>(
        `/auth/demo-login/${role}`
      );
      const { user, accessToken } = res.data.data;
      setSession(accessToken, user.role);
      set({ user, status: "authenticated" });
      return user;
    } catch (err) {
      const message = getErrorMessage(err);
      set({ status: "unauthenticated", error: message });
      throw new Error(message);
    }
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // ignore network errors on logout — clear local session regardless
    }
    clearSession();
    set({ user: null, status: "unauthenticated" });
  },
}));

/** Mounted once in app/providers.tsx to hydrate the session on first load. */
export function AuthHydrator() {
  const hydrate = useAuthStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return null;
}
