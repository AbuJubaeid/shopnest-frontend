"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Heart,
  User,
  Sparkles,
  Settings,
  ShoppingBag,
  Users,
  FolderTree,
  BarChart3,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { cn } from "@/lib/utils";

const USER_NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "Orders", icon: Package },
  { href: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
  { href: "/dashboard/recommendations", label: "For You", icon: Sparkles },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

const MANAGER_NAV = [
  { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/manager/products", label: "Products", icon: ShoppingBag },
  { href: "/dashboard/manager/orders", label: "Orders", icon: Package },
  { href: "/dashboard/manager/customers", label: "Customers", icon: Users },
  { href: "/dashboard/manager/reports", label: "Reports", icon: BarChart3 },
];

const ADMIN_NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/dashboard/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/dashboard/admin/orders", label: "Orders", icon: Package },
  { href: "/dashboard/admin/users", label: "Users", icon: Users },
  { href: "/dashboard/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();

  const nav = pathname.startsWith("/dashboard/admin")
    ? ADMIN_NAV
    : pathname.startsWith("/dashboard/manager")
      ? MANAGER_NAV
      : USER_NAV;

  const sectionLabel = pathname.startsWith("/dashboard/admin")
    ? "Admin"
    : pathname.startsWith("/dashboard/manager")
      ? "Manager"
      : "My Account";

  return (
    <aside className="w-full shrink-0 lg:w-60">
      <div className="mb-5 hidden items-center gap-3 rounded-lg border border-surface-border bg-surface p-4 lg:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 font-display font-semibold">
          {user?.name?.charAt(0).toUpperCase() ?? "U"}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="text-xs capitalize text-foreground-muted">{sectionLabel}</p>
        </div>
      </div>
      <nav className="flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors lg:shrink",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground-muted hover:bg-background-tint hover:text-foreground"
              )}
            >
              <item.icon size={16} />
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
