"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axiosClient";
import type { ApiResponse, Product, ProductQuery } from "@/types";

function buildParams(query: ProductQuery) {
  const params: Record<string, string | number> = {};
  if (query.page) params.page = query.page;
  if (query.limit) params.limit = query.limit;
  if (query.category) params.category = query.category;
  if (query.brand) params.brand = query.brand;
  if (query.minPrice !== undefined) params.minPrice = query.minPrice;
  if (query.maxPrice !== undefined) params.maxPrice = query.maxPrice;
  if (query.rating) params.rating = query.rating;
  if (query.search) params.search = query.search;
  if (query.sort) params.sort = query.sort;
  return params;
}

export function useProducts(query: ProductQuery = {}) {
  return useQuery({
    queryKey: ["products", query],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>("/products", {
        params: buildParams(query),
      });
      return { products: res.data.data, meta: res.data.meta };
    },
  });
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product>>(`/products/${slug}`);
      return res.data.data;
    },
    enabled: !!slug,
  });
}

export function useRelatedProducts(slug: string | undefined) {
  return useQuery({
    queryKey: ["product", slug, "related"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>(`/products/${slug}/related`);
      return res.data.data;
    },
    enabled: !!slug,
  });
}

function useProductCollection(key: string, path: string) {
  return useQuery({
    queryKey: ["products", key],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>(path);
      return res.data.data;
    },
  });
}

export const useFeaturedProducts = () => useProductCollection("featured", "/products/featured");
export const useFlashSaleProducts = () => useProductCollection("flash-sale", "/products/flash-sale");
export const useBestSellers = () => useProductCollection("best-sellers", "/products/best-sellers");
export const useTrendingProducts = () => useProductCollection("trending", "/products/trending");

export interface ProductFormInput {
  name: string;
  brand: string;
  category: string;
  description: string;
  shortSummary?: string;
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  specifications: { key: string; value: string }[];
  tags: string[];
  isFeatured?: boolean;
  isFlashSale?: boolean;
  flashSaleEndsAt?: string;
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: ProductFormInput) => {
      const res = await api.post<ApiResponse<Product>>("/products", data);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<ProductFormInput> }) => {
      const res = await api.patch<ApiResponse<Product>>(`/products/${id}`, data);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/products/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}
