"use client";

import Link from "next/link";
import Image from "next/image";
import { useLatestBlogPosts } from "@/hooks/useBlog";
import { Section } from "./Section";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatDate } from "@/lib/utils";

export function LatestBlog() {
  const { data: posts, isLoading } = useLatestBlogPosts(3);

  return (
    <Section eyebrow="From the journal" title="Latest from our blog" viewAllHref="/blog">
      <div className="grid gap-5 md:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-72 rounded-lg" />)
          : (posts ?? []).map((post) => (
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
                  <h3 className="mt-1.5 line-clamp-2 font-display font-semibold leading-snug group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-foreground-muted">{post.excerpt}</p>
                </div>
              </Link>
            ))}
      </div>
    </Section>
  );
}
