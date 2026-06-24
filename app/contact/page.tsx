"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "@/store/toast.store";

const schema = z.object({
  name: z.string().min(2, "Required"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(2, "Required"),
  message: z.string().min(10, "Tell us a bit more — at least 10 characters"),
});
type FormValues = z.infer<typeof schema>;

const INFO = [
  { icon: Mail, label: "support@shopnest.dev" },
  { icon: Phone, label: "+1 (555) 010-2024" },
  { icon: MapPin, label: "548 Market Street, San Francisco, CA" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    toast.success("Message sent — we'll reply within one business day.");
    reset();
  }

  return (
    <div className="container-shop py-14">
      <div className="mb-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Get in touch</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Contact Us</h1>
        <p className="mt-2 text-foreground-muted">
          Questions about an order, a product, or a partnership? Send us a note — our support team
          typically replies within a business day.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-lg border border-surface-border bg-surface p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Your name" error={errors.name?.message} {...register("name")} />
            <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
          </div>
          <Input label="Subject" error={errors.subject?.message} {...register("subject")} />
          <Textarea label="Message" rows={5} error={errors.message?.message} {...register("message")} />
          <Button type="submit" isLoading={isSubmitting}>
            <Send size={15} /> Send message
          </Button>
          {submitted && (
            <p className="text-sm text-emerald">Thanks for reaching out — we&apos;ll be in touch soon.</p>
          )}
        </form>

        <div className="space-y-4">
          {INFO.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-lg border border-surface-border bg-surface p-4 text-sm">
              <item.icon size={17} className="text-accent" />
              {item.label}
            </div>
          ))}
          <div className="rounded-lg border border-surface-border bg-background-tint p-4 text-sm text-foreground-muted">
            Looking for order help instead? Visit your{" "}
            <a href="/dashboard/orders" className="font-medium text-accent">
              Orders dashboard
            </a>{" "}
            for tracking and returns.
          </div>
        </div>
      </div>
    </div>
  );
}
