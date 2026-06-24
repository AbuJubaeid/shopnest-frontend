import Link from "next/link";
import { Package, RotateCcw, CreditCard, Truck, ShieldCheck, MessageCircle } from "lucide-react";

const TOPICS = [
  {
    icon: Package,
    title: "Orders & Tracking",
    body: "View order status, tracking history, and invoices from your dashboard's Orders page. Tracking updates as your order moves from processing to delivery.",
    href: "/dashboard/orders",
    linkLabel: "Go to your orders",
  },
  {
    icon: RotateCcw,
    title: "Returns & Refunds",
    body: "Most items can be returned within 30 days of delivery for a full refund, provided they're unused and in original packaging. Refunds are issued to your original payment method within 5-7 business days of us receiving the return.",
  },
  {
    icon: Truck,
    title: "Shipping",
    body: "Standard shipping takes 3-6 business days domestically and 7-14 days internationally. Orders over $40 ship free. You'll receive tracking details by email as soon as your order leaves our warehouse.",
  },
  {
    icon: CreditCard,
    title: "Payments",
    body: "We accept major credit/debit cards, PayPal, and cash on delivery in supported regions. All card payments are processed securely — we never store full card numbers on our servers.",
  },
  {
    icon: ShieldCheck,
    title: "Account & Security",
    body: "You can update your password, email, and shipping address anytime from Settings. If you suspect unauthorized access to your account, contact support immediately and we'll lock it down.",
  },
  {
    icon: MessageCircle,
    title: "Still need help?",
    body: "Our support team responds to most messages within a business day.",
    href: "/contact",
    linkLabel: "Contact support",
  },
];

export default function HelpPage() {
  return (
    <div className="container-shop py-14">
      <div className="mb-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Help Center</p>
        <h1 className="mt-2 font-display text-3xl font-bold">How can we help?</h1>
        <p className="mt-2 text-foreground-muted">
          Browse common topics below, or reach out directly if you can&apos;t find what you need.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((topic) => (
          <div key={topic.title} className="rounded-lg border border-surface-border bg-surface p-6">
            <topic.icon size={20} className="text-accent" />
            <h3 className="mt-3 font-display font-semibold">{topic.title}</h3>
            <p className="mt-2 text-sm text-foreground-muted">{topic.body}</p>
            {topic.href && (
              <Link href={topic.href} className="mt-3 inline-block text-sm font-medium text-accent">
                {topic.linkLabel} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
