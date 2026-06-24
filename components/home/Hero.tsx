"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useFeaturedProducts } from "@/hooks/useProducts";

const HIGHLIGHTS = [
  { icon: Truck, label: "Free shipping over $40" },
  { icon: ShieldCheck, label: "Secure checkout" },
  { icon: Sparkles, label: "AI-picked for you" },
];

export function Hero() {
  const { data: featured } = useFeaturedProducts();
  const slides = (featured ?? []).slice(0, 5);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => setActive((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const current = slides[active];

  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-ink text-paper md:min-h-[68vh]">
      <div className="container-shop grid w-full items-center gap-10 py-16 md:grid-cols-2 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-marigold">
            <Sparkles size={13} /> New season, new arrivals
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl lg:text-6xl">
            Everything you need,
            <br /> nested in one place.
          </h1>
          <p className="mt-5 max-w-md text-paper/70">
            Shop electronics, fashion, home, beauty and more — with AI-powered recommendations
            that actually get your taste, and checkout that takes seconds.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products">
              <Button size="lg">
                Shop Now <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/products?flashSale=true">
              <Button size="lg" variant="outline" className="border-white/30 text-paper hover:bg-white/10">
                View Flash Sale
              </Button>
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-paper/70">
                <Icon size={16} className="text-marigold" /> {label}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current._id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <Link href={`/product/${current.slug}`} className="block h-full w-full">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white/5 shadow-pop">
                    {current.images[0] && (
                      <Image
                        src={current.images[0]}
                        alt={current.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 480px"
                        className="object-cover"
                        priority
                      />
                    )}
                  </div>
                  <div className="absolute -bottom-4 left-4 right-4 rounded-xl bg-surface px-4 py-3 text-ink shadow-pop">
                    <p className="line-clamp-1 text-sm font-semibold">{current.name}</p>
                    <p className="price-tag text-accent font-bold">
                      ${(current.discountPrice ?? current.price).toFixed(2)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
          {slides.length > 1 && (
            <div className="absolute -bottom-12 left-1/2 flex -translate-x-1/2 gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s._id}
                  onClick={() => setActive(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-marigold" : "w-1.5 bg-white/30"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
