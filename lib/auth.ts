import Cookies from "js-cookie";
import type { UserRole } from "@/types";

const ACCESS_TOKEN_KEY = "shopnest_access_token";
const ROLE_COOKIE_KEY = "shopnest_role";

/**
 * The real access token lives in localStorage and is attached to every API
 * request via the Authorization header — it never touches a readable cookie.
 * A lightweight, non-sensitive role cookie is set alongside it purely so
 * `middleware.ts` can gate dashboard routes at the edge without a network
 * call. The httpOnly refresh token cookie (set by the backend) is what
 * actually keeps the session alive across reloads.
 */
export function setSession(accessToken: string, role: UserRole) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  }
  Cookies.set(ROLE_COOKIE_KEY, role, { expires: 7, sameSite: "lax" });
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRoleCookie(): UserRole | null {
  const role = Cookies.get(ROLE_COOKIE_KEY);
  return (role as UserRole) ?? null;
}

export function clearSession() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
  Cookies.remove(ROLE_COOKIE_KEY);
}
