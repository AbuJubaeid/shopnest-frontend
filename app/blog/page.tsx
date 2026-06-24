"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useBlogPosts } from "@/hooks/useBlog";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatDate } from "@/lib/utils";

export default function BlogPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useBlogPosts(page, 9);

  return (
    <div className="container-shop py-14">
      <div className="mb-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">The Journal</p>
        <h1 className="mt-2 font-display text-3xl font-bold">From the ShopNest blog</h1>
        <p className="mt-2 text-foreground-muted">
          Buying guides, product deep-dives, and tips from our team.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-80 rounded-lg" />)
          : (data?.posts ?? []).map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-lg border border-surface-border bg-surface shadow-card transition-shadow hover:shadow-pop"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-background-tint">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-foreground-muted">{formatDate(post.createdAt)}</p>
                  <h2 className="mt-1.5 line-clamp-2 font-display font-semibold leading-snug group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-foreground-muted">{post.excerpt}</p>
                </div>
              </Link>
            ))}
      </div>

      {data?.meta?.totalPages && data.meta.totalPages > 1 && (
        <div className="mt-10">
          <Pagination page={page} totalPages={data.meta.totalPages as number} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
