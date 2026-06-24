"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axiosClient";
import type { ApiResponse, BlogPost } from "@/types";

export function useBlogPosts(page = 1, limit = 9) {
  return useQuery({
    queryKey: ["blog", page, limit],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BlogPost[]>>("/blog", { params: { page, limit } });
      return { posts: res.data.data, meta: res.data.meta };
    },
  });
}

export function useLatestBlogPosts(limit = 3) {
  return useQuery({
    queryKey: ["blog", "latest", limit],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BlogPost[]>>("/blog", { params: { page: 1, limit } });
      return res.data.data;
    },
  });
}

export function useBlogPost(slug: string | undefined) {
  return useQuery({
    queryKey: ["blog", slug],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BlogPost>>(`/blog/${slug}`);
      return res.data.data;
    },
    enabled: !!slug,
  });
}
