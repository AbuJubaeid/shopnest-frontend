"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "@/store/toast.store";

export function Newsletter() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("You're subscribed! Watch your inbox for deals.");
    setEmail("");
  }

  return (
    <section className="bg-accent">
      <div className="container-shop flex flex-col items-center gap-5 py-14 text-center text-ink md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3">
          <Mail size={28} />
          <div>
            <h3 className="font-display text-xl font-bold">Get 10% off your first order</h3>
            <p className="text-sm text-ink/80">Subscribe for early access to drops and flash sales.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-12 flex-1 rounded-md border border-ink/20 bg-paper px-4 text-sm text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-ink/40"
          />
          <Button type="submit" size="lg" className="bg-ink text-paper hover:brightness-110">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
