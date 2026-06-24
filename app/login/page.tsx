"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogIn } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import { getErrorMessage } from "@/lib/axiosClient";
import { dashboardPathForRole } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
type FormValues = z.infer<typeof schema>;

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const login = useAuthStore((s) => s.login);
  const demoLogin = useAuthStore((s) => s.demoLogin);
  const [demoLoading, setDemoLoading] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    try {
      const user = await login(values.email, values.password);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}!`);
      router.push(redirect || dashboardPathForRole(user.role));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleDemoLogin(role: "user" | "manager" | "admin") {
    setDemoLoading(role);
    try {
      const user = await demoLogin(role);
      toast.success(`Signed in as demo ${role}`);
      router.push(redirect || dashboardPathForRole(user.role));
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDemoLoading(null);
    }
  }

  return (
    <div className="container-shop flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <div className="mb-7 text-center">
          <Link href="/" className="font-display text-xl font-bold">
            Shop<span className="text-accent">Nest</span>
          </Link>
          <h1 className="mt-4 font-display text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-foreground-muted">Sign in to continue shopping.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            <LogIn size={16} /> Log in
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <hr className="flex-1 border-surface-border" />
          <span className="text-xs text-foreground-muted">or try a demo account</span>
          <hr className="flex-1 border-surface-border" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            isLoading={demoLoading === "user"}
            onClick={() => handleDemoLogin("user")}
          >
            Demo User
          </Button>
          <Button
            variant="outline"
            size="sm"
            isLoading={demoLoading === "manager"}
            onClick={() => handleDemoLogin("manager")}
          >
            Demo Manager
          </Button>
          <Button
            variant="outline"
            size="sm"
            isLoading={demoLoading === "admin"}
            onClick={() => handleDemoLogin("admin")}
          >
            Demo Admin
          </Button>
        </div>

        <p className="mt-7 text-center text-sm text-foreground-muted">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-accent">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <LoginContent />
    </Suspense>
  );
}
