"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowLeft } from "lucide-react";
import { useBlogPost } from "@/hooks/useBlog";
import { Skeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const { data: post, isLoading } = useBlogPost(params.slug);

  if (isLoading) {
    return (
      <div className="container-shop max-w-2xl space-y-4 py-14">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-shop py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Post not found</h1>
      </div>
    );
  }

  const author = typeof post.author === "string" ? null : post.author;

  return (
    <article className="container-shop max-w-2xl py-14">
      <Link href="/blog" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        <ArrowLeft size={15} /> Back to blog
      </Link>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>
      <div className="mt-4 flex items-center gap-2 text-sm text-foreground-muted">
        {author && <span>By {author.name}</span>}
        <span className="flex items-center gap-1">
          <CalendarDays size={13} /> {formatDate(post.createdAt)}
        </span>
      </div>

      <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-lg bg-background-tint">
        <Image src={post.coverImage} alt={post.title} fill sizes="(max-width: 768px) 100vw, 700px" className="object-cover" priority />
      </div>

      <div className="prose-shop mt-8 whitespace-pre-line text-[15px] leading-relaxed text-foreground">
        {post.content}
      </div>
    </article>
  );
}
