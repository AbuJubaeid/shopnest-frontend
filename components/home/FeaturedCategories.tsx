"use client";

import Link from "next/link";
import Image from "next/image";
import { useCategories } from "@/hooks/useCategories";
import { Section } from "./Section";
import { Skeleton } from "@/components/ui/Skeleton";

export function FeaturedCategories() {
  const { data: categories, isLoading } = useCategories();
  const featured = (categories ?? []).filter((c) => c.isFeatured);

  return (
    <Section eyebrow="Browse" title="Shop by category" viewAllHref="/products">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-[4/3] rounded-lg" />)
          : featured.map((category) => (
              <Link
                key={category._id}
                href={`/products?category=${category.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-background-tint"
              >
                {category.image && (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute bottom-3 left-3 font-display text-sm font-semibold text-white md:text-base">
                  {category.name}
                </span>
              </Link>
            ))}
      </div>
    </Section>
  );
}
