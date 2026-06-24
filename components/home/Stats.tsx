"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Package, Star, Globe } from "lucide-react";

const STATS = [
  { icon: Users, value: 48000, suffix: "+", label: "Happy customers" },
  { icon: Package, value: 120000, suffix: "+", label: "Orders delivered" },
  { icon: Star, value: 4.8, suffix: "/5", label: "Average rating", decimals: 1 },
  { icon: Globe, value: 35, suffix: "+", label: "Countries shipped to" },
];

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    function step(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(value * progress);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {decimals ? display.toFixed(decimals) : Math.round(display).toLocaleString()}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-y border-surface-border bg-surface py-14">
      <div className="container-shop grid grid-cols-2 gap-8 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="text-center"
          >
            <stat.icon className="mx-auto mb-2 text-accent" size={22} />
            <p className="price-tag text-2xl font-bold md:text-3xl">
              <Counter value={stat.value} decimals={stat.decimals} />
              {stat.suffix}
            </p>
            <p className="mt-1 text-sm text-foreground-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
