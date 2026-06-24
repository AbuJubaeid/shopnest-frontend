"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping arrives in 3–6 business days within the country, and 7–14 days for international orders. You'll get tracking details by email as soon as your order ships.",
  },
  {
    q: "What's your return policy?",
    a: "Most items can be returned within 30 days of delivery for a full refund, as long as they're unused and in original packaging. Visit your order in the dashboard to start a return.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes — we currently ship to over 35 countries. Shipping fees and delivery estimates are calculated at checkout based on your address.",
  },
  {
    q: "How do the AI recommendations work?",
    a: "We look at your browsing activity, wishlist, and past orders to surface products you're more likely to want — the more you shop, the better the picks get.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be modified or cancelled within 1 hour of placing them from your Orders dashboard. After that, our fulfillment team may have already started packing it.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section eyebrow="Good to know" title="Frequently asked questions" tint>
      <div className="mx-auto max-w-2xl divide-y divide-surface-border rounded-lg border border-surface-border bg-surface">
        {FAQS.map((item, i) => (
          <div key={item.q}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-medium">{item.q}</span>
              <ChevronDown
                size={18}
                className={cn("shrink-0 text-foreground-muted transition-transform", open === i && "rotate-180")}
              />
            </button>
            {open === i && (
              <p className="px-5 pb-4 text-sm leading-relaxed text-foreground-muted">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
