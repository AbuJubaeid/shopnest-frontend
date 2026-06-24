"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  User as UserIcon,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Package,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useUIStore } from "@/store/ui.store";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useCategories } from "@/hooks/useCategories";
import { dashboardPathForRole, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const router = useRouter();
  const { user, status, logout } = useAuthStore();
  const { mobileNavOpen, setMobileNavOpen } = useUIStore();
  const { data: cart } = useCart();
  const { data: wishlist } = useWishlist();
  const { data: categories } = useCategories();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const cartCount = cart?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;
  const wishlistCount = wishlist?.length ?? 0;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(searchQuery ? `/products?search=${encodeURIComponent(searchQuery)}` : "/products");
    setMobileNavOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/90 backdrop-blur-md">
      <div className="container-shop flex h-16 items-center gap-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight shrink-0">
          Shop<span className="text-accent">Nest</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-background-tint">
              Categories <ChevronDown size={14} />
            </button>
            {categoriesOpen && (
              <div className="absolute left-0 top-full w-64 rounded-lg border border-surface-border bg-surface p-2 shadow-pop">
                {(categories ?? []).map((c) => (
                  <Link
                    key={c._id}
                    href={`/products?category=${c.slug}`}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-background-tint"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-background-tint"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden flex-1 max-w-md md:flex">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted"
            />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              className="h-10 w-full rounded-full border border-surface-border bg-background-tint pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <ThemeToggle />
          <Link
            href="/dashboard/wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-md text-foreground-muted hover:bg-background-tint hover:text-foreground"
            aria-label="Wishlist"
          >
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-md text-foreground-muted hover:bg-background-tint hover:text-foreground"
            aria-label="Cart"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                {cartCount}
              </span>
            )}
          </Link>

          {status === "authenticated" && user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background-tint text-sm font-semibold"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-surface-border bg-surface p-2 shadow-pop">
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-foreground-muted">{user.email}</p>
                  </div>
                  <hr className="my-1 border-surface-border" />
                  <Link
                    href={dashboardPathForRole(user.role)}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-background-tint"
                  >
                    <LayoutDashboard size={15} /> Dashboard
                  </Link>
                  <Link
                    href="/dashboard/orders"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-background-tint"
                  >
                    <Package size={15} /> Orders
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-background-tint"
                  >
                    <Settings size={15} /> Settings
                  </Link>
                  <hr className="my-1 border-surface-border" />
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                      router.push("/");
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-danger hover:bg-danger/10"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">
                  <UserIcon size={15} /> Sign up
                </Button>
              </Link>
            </div>
          )}

          <button
            className="flex h-10 w-10 items-center justify-center rounded-md lg:hidden"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Toggle menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-surface-border bg-surface lg:hidden",
          mobileNavOpen ? "block" : "hidden"
        )}
      >
        <div className="container-shop flex flex-col gap-1 py-3">
          <form onSubmit={handleSearch} className="mb-2">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                className="h-10 w-full rounded-full border border-surface-border bg-background-tint pl-9 pr-3 text-sm"
              />
            </div>
          </form>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileNavOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-background-tint"
            >
              {link.label}
            </Link>
          ))}
          {status !== "authenticated" && (
            <div className="mt-2 flex gap-2">
              <Link href="/login" className="flex-1" onClick={() => setMobileNavOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  Log in
                </Button>
              </Link>
              <Link href="/register" className="flex-1" onClick={() => setMobileNavOpen(false)}>
                <Button size="sm" className="w-full">
                  Sign up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
