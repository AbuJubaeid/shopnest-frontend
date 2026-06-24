"use client";

import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { useToastStore } from "@/store/toast.store";
import { cn } from "@/lib/utils";

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

const colors = {
  success: "border-emerald/30 text-emerald",
  error: "border-danger/30 text-danger",
  info: "border-accent/30 text-ink",
};

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => {
        const Icon = icons[t.variant];
        return (
          <div
            key={t.id}
            className={cn(
              "flex items-start gap-2.5 rounded-md border bg-surface px-4 py-3 text-sm shadow-pop animate-in",
              colors[t.variant]
            )}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="flex-1 text-foreground">{t.message}</p>
            <button onClick={() => dismiss(t.id)} className="text-foreground-muted hover:text-foreground">
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
