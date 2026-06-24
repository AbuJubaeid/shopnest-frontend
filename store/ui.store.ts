"use client";

import { create } from "zustand";

interface UIState {
  mobileNavOpen: boolean;
  cartDrawerOpen: boolean;
  searchOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
  setCartDrawerOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  cartDrawerOpen: false,
  searchOpen: false,
  setMobileNavOpen: (v) => set({ mobileNavOpen: v }),
  setCartDrawerOpen: (v) => set({ cartDrawerOpen: v }),
  setSearchOpen: (v) => set({ searchOpen: v }),
}));
