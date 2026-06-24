const SECTIONS = [
  {
    title: "Information we collect",
    body: "When you create an account, place an order, or contact support, we collect information such as your name, email address, shipping address, and order history. We also collect basic usage data — like pages viewed and products browsed — to improve search results and recommendations.",
  },
  {
    title: "How we use your information",
    body: "We use your information to process orders, provide customer support, personalize product recommendations, and send order-related communications. With your consent, we may also send promotional emails about new arrivals and sales, which you can opt out of at any time.",
  },
  {
    title: "Payment information",
    body: "Card payments are processed through secure, PCI-compliant payment processors. We do not store full card numbers on our own servers.",
  },
  {
    title: "Sharing your information",
    body: "We share information with shipping carriers to deliver your orders and with service providers who help us operate the platform (such as hosting and analytics providers). We do not sell your personal information to third parties.",
  },
  {
    title: "Cookies",
    body: "We use cookies to keep you signed in, remember your cart, and understand how the site is used. You can control cookie preferences through your browser settings, though some features may not work properly with cookies disabled.",
  },
  {
    title: "Data retention",
    body: "We retain account and order information for as long as your account is active or as needed to comply with legal obligations, resolve disputes, and enforce our agreements.",
  },
  {
    title: "Your rights",
    body: "You can access, update, or request deletion of your personal information at any time from your account settings, or by contacting support. Depending on your location, you may have additional rights under local data protection law.",
  },
  {
    title: "Changes to this policy",
    body: "We may update this policy from time to time. We'll note material changes here and, where required, notify you directly.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-shop max-w-3xl py-14">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">Legal</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-foreground-muted">Last updated: June 2026</p>

      <div className="mt-8 space-y-7">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-lg font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{s.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-xs text-foreground-muted">
        This is a demo privacy policy for illustrative purposes and does not constitute legal advice.
      </p>
    </div>
  );
}
