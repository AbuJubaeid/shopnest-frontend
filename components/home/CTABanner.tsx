import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-paper md:py-20">
      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-marigold/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald/20 blur-3xl" />
      <div className="container-shop relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl font-display text-3xl font-bold md:text-4xl">
          Ready to find your next favorite thing?
        </h2>
        <p className="max-w-md text-paper/70">
          Join thousands of shoppers getting AI-curated picks, flash-sale alerts, and fast,
          reliable delivery.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/products">
            <Button size="lg">
              Start Shopping <ArrowRight size={16} />
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" variant="outline" className="border-white/30 text-paper hover:bg-white/10">
              Create an account
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
