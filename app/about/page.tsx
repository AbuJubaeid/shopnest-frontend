import Image from "next/image";
import { Sparkles, Globe2, ShieldCheck, Heart } from "lucide-react";

const VALUES = [
  {
    icon: Sparkles,
    title: "Curated, not crowded",
    body: "We'd rather list products our team actually believes in than chase every trend. Every category is hand-picked and continuously reviewed.",
  },
  {
    icon: ShieldCheck,
    title: "Trust by default",
    body: "Secure checkout, transparent pricing, and a 30-day return window on every order — no fine print required.",
  },
  {
    icon: Globe2,
    title: "Built for everywhere",
    body: "We ship to over 35 countries and localize pricing, so shopping with us feels native no matter where you are.",
  },
  {
    icon: Heart,
    title: "Customers first",
    body: "Our support team resolves the vast majority of issues within a day, and our recommendation engine only gets better the more you shop.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-ink py-16 text-paper md:py-20">
        <div className="container-shop max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-marigold">About ShopNest</p>
          <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            We built the marketplace we wanted to shop on ourselves.
          </h1>
          <p className="mt-4 text-paper/70">
            ShopNest started as a small team frustrated with marketplaces that prioritized ad
            placements over actual product quality. Today we carry thousands of products across
            electronics, fashion, home, and beauty — all chosen with the same question in mind:
            would we buy this for someone we care about?
          </p>
        </div>
      </section>

      <section className="container-shop py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-lg border border-surface-border bg-surface p-6">
              <v.icon size={22} className="text-accent" />
              <h3 className="mt-3 font-display font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-foreground-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background-tint py-16">
        <div className="container-shop grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">How we pick what we sell</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              Every product on ShopNest goes through a sourcing review — checking build quality,
              seller reliability, and real customer feedback before it ever reaches the catalog.
              We also use an AI-assisted recommendation system that learns from browsing and
              purchase patterns to surface items shoppers are actually likely to want, instead of
              just the highest-margin listing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              We&apos;re a small but growing team spread across three time zones, which is part of why
              support response times stay fast even as the catalog keeps expanding.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
            <Image
              src="https://picsum.photos/seed/shopnest-about/800/600"
              alt="ShopNest team at work"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
