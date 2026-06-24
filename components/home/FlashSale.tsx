"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { useFlashSaleProducts } from "@/hooks/useProducts";
import { Section } from "./Section";
import { ProductGrid } from "@/components/product/ProductGrid";

function useCountdown(target?: string) {
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    if (!target) return;
    const end = new Date(target).getTime();
    const tick = () => setRemaining(Math.max(0, end - Date.now()));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [target]);

  const h = Math.floor(remaining / 3.6e6);
  const m = Math.floor((remaining % 3.6e6) / 6e4);
  const s = Math.floor((remaining % 6e4) / 1000);
  return { h, m, s, expired: remaining <= 0 };
}

export function FlashSale() {
  const { data, isLoading } = useFlashSaleProducts();
  const endsAt = data?.[0]?.flashSaleEndsAt;
  const { h, m, s, expired } = useCountdown(endsAt);

  return (
    <Section
      dark
      eyebrow="Limited time"
      title="Flash sale"
      description={
        endsAt && !expired
          ? undefined
          : "More deals dropping soon — check back shortly."
      }
      viewAllHref="/products?flashSale=true"
    >
      {endsAt && !expired && (
        <div className="mb-7 -mt-2 flex items-center gap-3">
          <Zap size={18} className="text-marigold" />
          <div className="flex gap-2 price-tag text-sm">
            {[
              [h, "h"],
              [m, "m"],
              [s, "s"],
            ].map(([val, unit]) => (
              <span key={unit} className="rounded-md bg-white/10 px-2.5 py-1.5 font-bold text-marigold">
                {String(val).padStart(2, "0")}
                {unit}
              </span>
            ))}
          </div>
          <span className="text-sm text-paper/60">left on these deals</span>
        </div>
      )}
      <div className="rounded-xl bg-white/[0.03] p-4 md:p-6">
        <ProductGrid products={data} isLoading={isLoading} />
      </div>
    </Section>
  );
}
