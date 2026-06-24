import { type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionProps {
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  viewAllHref?: string;
  tint?: boolean;
  dark?: boolean;
  children: ReactNode;
  className?: string;
}

export function Section({
  eyebrow,
  title,
  description,
  viewAllHref,
  tint,
  dark,
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-20",
        dark && "bg-ink text-paper",
        tint && !dark && "bg-background-tint",
        className
      )}
    >
      <div className="container-shop">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && (
              <p
                className={cn(
                  "mb-2 text-xs font-semibold uppercase tracking-widest",
                  dark ? "text-marigold" : "text-accent"
                )}
              >
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
            {description && (
              <p className={cn("mt-2 text-sm", dark ? "text-paper/70" : "text-foreground-muted")}>
                {description}
              </p>
            )}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className={cn(
                "flex items-center gap-1.5 text-sm font-semibold",
                dark ? "text-marigold hover:text-marigold/80" : "text-accent hover:text-accent/80"
              )}
            >
              View all <ArrowRight size={15} />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
