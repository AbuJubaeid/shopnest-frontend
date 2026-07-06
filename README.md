# ShopNest — Frontend

Next.js 16 (App Router) + TypeScript storefront and dashboard for ShopNest, talking to the
companion Express/MongoDB backend in `../backend`.

## Tech Stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Zustand, TanStack Query, Axios, React Hook
Form + Zod, Recharts, Framer Motion, next-themes (light/dark), self-hosted fonts via Fontsource
(Space Grotesk + Inter — no Google Fonts network dependency).

## 1. Setup

```bash
cd frontend
npm install
cp .env.example .env.local
# edit NEXT_PUBLIC_API_URL if your backend isn't on localhost:5000
```

**Start the backend first** (see `../backend/README.md`) — the frontend has nothing to show
without it.

## 2. Run

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start         # serve the production build
npm run lint
```

## 3. Logging in

Use the **Demo User / Demo Manager / Demo Admin** buttons on the `/login` page — each one
calls the backend's demo-login endpoint, which creates the account on first use. No signup
required. Credentials, if you want to log in manually instead:

| Role    | Email                   | Password         |
| ------- | ----------------------- | ---------------- |
| Admin   | demo.admin@shopnest.dev | DemoPassword123! |
| Manager | manager@shopnest.dev    | DemoPassword123! |
| User    | demo.user@shopnest.dev  | DemoPassword123! |

## 4. Project structure

```
app/                  Next.js App Router pages (file-based routing)
  dashboard/          Shared layout + role-specific routes (user / manager / admin)
components/
  ui/                 Design-system primitives (Button, Input, Price, Modal, ...)
  layout/             Navbar, Footer, ThemeToggle
  home/               Homepage sections (Hero, FlashSale, FAQ, ...)
  product/            Product card/grid/gallery/reviews
  dashboard/          Shared admin/manager building blocks (DataTable, Charts, *Manager)
  ai/                 AI Description Generator widget
hooks/                One TanStack Query hook file per backend resource
store/                Zustand stores: auth, toast, ui
lib/                  axios client (with silent token refresh), auth/cookie helpers, utils
types/                Shared TypeScript types mirroring the backend models
proxy.ts              Route guarding for /dashboard/** by role (Next 16's middleware convention)
```

## 5. Auth model (read this before changing it)

The backend issues its own JWT access token (kept in `localStorage`, attached via the
`Authorization` header) plus an httpOnly refresh-token cookie. A second, non-sensitive
**role cookie** (`shopnest_role`) is set alongside the access token purely so `proxy.ts`
(Next's middleware-equivalent) can gate `/dashboard/**` routes by role without a network
round-trip. On a 401, `lib/axiosClient.ts` silently calls `/auth/refresh` once and retries the
original request before giving up.

This intentionally replaces Clerk from the original spec so the whole app runs with zero
external accounts — see the backend README for the swap-in seam if you want to add Clerk later.

## 6. Design system

Tokens live in `app/globals.css` as CSS variables, mapped into Tailwind v4's `@theme inline`:

- **Palette:** Ink `#161A2E`, Marigold `#F2A33D` (single accent), Emerald `#1E8E5A`
  (secondary/success), Paper `#FAF8F4` (light surface) — full dark-mode override block included.
- **Type:** Space Grotesk for headings/numerals (`.font-display`), Inter for body text.
- **Signature element:** the `.price-tag` class (tabular-nums, display font) used everywhere a
  price renders, via the shared `<Price>` component — keeps every price in the app visually
  consistent.
- Light/dark mode is handled by `next-themes`, toggleable from the navbar or
  `/dashboard/settings`, and persists across reloads.
