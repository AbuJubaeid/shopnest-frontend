"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { LogOut, Moon, Sun, Monitor, Bell } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const logout = useAuthStore((s) => s.logout);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="font-display text-2xl font-bold">Settings</h1>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-3 font-display font-semibold">Appearance</h2>
        <div className="grid grid-cols-3 gap-2">
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-md border p-3 text-sm",
                theme === value ? "border-accent bg-accent/10" : "border-surface-border hover:bg-background-tint"
              )}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-surface-border bg-surface p-5">
        <h2 className="mb-3 flex items-center gap-2 font-display font-semibold">
          <Bell size={16} /> Notifications
        </h2>
        <div className="space-y-3 text-sm">
          <label className="flex items-center justify-between">
            <span>Order status updates</span>
            <input
              type="checkbox"
              checked={orderUpdates}
              onChange={(e) => setOrderUpdates(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-marigold)]"
            />
          </label>
          <label className="flex items-center justify-between">
            <span>Promotions & flash sale alerts</span>
            <input
              type="checkbox"
              checked={promotions}
              onChange={(e) => setPromotions(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-marigold)]"
            />
          </label>
        </div>
        <p className="mt-3 text-xs text-foreground-muted">
          These preferences are stored locally for this demo and aren&apos;t persisted to your account yet.
        </p>
      </div>

      <div className="rounded-lg border border-danger/30 bg-surface p-5">
        <h2 className="mb-1 font-display font-semibold text-danger">Account</h2>
        <p className="mb-3 text-sm text-foreground-muted">Sign out of ShopNest on this device.</p>
        <Button
          variant="danger"
          onClick={() => {
            logout();
            toast.success("Signed out");
            router.push("/");
          }}
        >
          <LogOut size={15} /> Log out
        </Button>
      </div>
    </div>
  );
}
