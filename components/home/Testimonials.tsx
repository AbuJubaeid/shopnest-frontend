import { Star } from "lucide-react";
import { Section } from "./Section";

const TESTIMONIALS = [
  {
    name: "Priya Nair",
    role: "Verified buyer",
    quote:
      "Ordered a laptop and a monitor together and both showed up two days early. The checkout was the fastest I've used for an electronics order.",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    role: "Verified buyer",
    quote:
      "The recommendation section actually nailed it — it suggested a backpack to go with the hiking boots I bought last month and I ended up loving it.",
    rating: 5,
  },
  {
    name: "Sofia Almeida",
    role: "Verified buyer",
    quote:
      "Customer support helped me swap a size on a dress within minutes of checkout. Painless return process too.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <Section eyebrow="Customer love" title="What shoppers are saying" tint>
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="flex flex-col rounded-lg border border-surface-border bg-surface p-6 shadow-card">
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={15}
                  className={i < t.rating ? "fill-marigold text-marigold" : "text-surface-border"}
                />
              ))}
            </div>
            <p className="flex-1 text-sm leading-relaxed text-foreground-muted">“{t.quote}”</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-display text-sm font-semibold text-ink">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-foreground-muted">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
