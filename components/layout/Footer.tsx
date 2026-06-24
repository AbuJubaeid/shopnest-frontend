import Link from "next/link";
import { MessageCircle, Rss, Send, Mail } from "lucide-react";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/products", label: "All Products" },
      { href: "/products?sort=newest", label: "New Arrivals" },
      { href: "/products?flashSale=true", label: "Flash Sale" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/help", label: "Help Center" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/dashboard/orders", label: "Track Order" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-ink text-paper">
      <div className="container-shop grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link href="/" className="font-display text-xl font-bold">
            Shop<span className="text-marigold">Nest</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-paper/70">
            Everything you need, nested in one place — electronics, fashion, home, beauty, and
            more, with AI-powered recommendations and fast, reliable checkout.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[MessageCircle, Rss, Send, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-marigold hover:text-ink"
                aria-label="Social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-semibold text-paper">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/70 hover:text-marigold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="container-shop text-center text-xs text-paper/50">
          © {new Date().getFullYear()} ShopNest. All rights reserved. Built as a demo project.
        </p>
      </div>
    </footer>
  );
}
