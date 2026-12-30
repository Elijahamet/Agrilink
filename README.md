# Agrilink — Produce Exchange

A direct farm-to-market produce exchange connecting verified smallholder cooperatives and market buyers across Ghana with standardized crate weights, 4-digit pickup PIN verification, Mobile Money settlement tracking, and weather-informed harvest planning.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Language:** React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Icons & Typography:** `lucide-react` `1.96.0`, `Outfit`, `Instrument Sans`, `Red Hat Mono` (loaded via `next/font/google`)

---

## Application Routes

### Public & Authentication
- `/` — Landing page featuring a split hero with layered harvest passes, dual-row hub/produce marquee, color-coded feature highlights, filterable standardized listings (`All Produce`, `Vegetables`, `Plantains & Tubers`, `Leafy Greens`), scroll-driven 3-step journey (`ThreeStepJourney`), regional weather belt outlook, interactive FAQ accordion, Monday digest signup, and view-only/authenticated Quick Order modal.
- `/produce` — Standalone public Produce Market view with no workspace side navigation bar; supports category filters and search in view-only mode for guests and requires account creation or login before completing transactions.
- `/login` — Split sign-in portal with `Farmer` and `Buyer` role switching and password visibility toggle.
- `/signup` — 2-step onboarding flow (`Step 1` account & role selection, `Step 2` farmer cooperative or buyer sourcing setup with custom crop/produce tags).

### Farmer Workspace
- `/farmer` — Farmer overview dashboard (`Today's overview` metrics, farm-gate open/pause toggle, quick actions bar, tabbed pending orders / live harvests / pickup slots, and New Harvest modal).
- `/farmer/orders` — Filterable buyer order requests (`All`, `Pending`, `Confirmed`, `Completed`) with search and status actions (`Confirm`, `Decline`, `Mark Dispatched`).
- `/farmer/harvests` — Status-coded harvest inventory (`Live`, `Low Stock`, `Paused`) with live `+` / `-` stock counters, pause/resume controls, and Add Harvest Listing modal.
- `/farmer/pickups` — Split perforated driver handover pass, pickup queue filters, 4-digit PIN verification form (`Confirm & Release Crates`), collection hub status toggles, and Add Pickup Window modal.
- `/farmer/profile` — Editable farm & contact settings, grown-crop pills, MTN Mobile Money payout details, and notification switches.

### Buyer Workspace
- `/buyer` — Buyer workspace overview displaying monthly spend summary, active handover PIN card, order status tabs (`Upcoming Pickups`, `Pending Approval`, `Delivered`), and saved-farm Quick Order cards.
- `/buyer/browse` — Produce marketplace with live lot/hub summary tiles, category & `Saved` favorite filters, search bar, heart bookmarking, and `QuickOrderModal`.
- `/buyer/orders` — Buyer order history (`All`, `Confirmed`, `Pending`, `Completed`) with handover PIN links, cancel, and 1-click reorder actions.
- `/buyer/pickups` — Collection schedule with perforated handover ticket pass, interactive PIN selector, clipboard copy button, and `BUYER_HUBS_DIRECTORY`.
- `/buyer/profile` — Editable buyer business details, regularly sourced produce chips, MTN Mobile Money escrow card, and SMS/route alert toggles.

---

## Core Architecture & Components

- `src/components/AgrilinkStore.tsx` (`AgrilinkProvider`, `useAgrilink`) — Client-side React Context state holding authentication role (`authRole`, `signInAs`, `signOut`), farmer harvests, orders, pickup windows, hubs, buyer marketplace, buyer orders, and profile settings.
- `src/components/PortalShell.tsx` — Fixed desktop `#00652c` emerald sidebar, sticky mobile header, and responsive slide-over drawer wrapping all farmer and buyer portal pages.
- `src/components/QuickOrderModal.tsx` — Reusable crate quantity, pickup slot selector, and MoMo escrow checkout modal with confirmation feedback.
- `src/components/LandingMotion.tsx` — Lightweight `RevealOnScroll` (Web Animations API) and `CountUpMetric` (`IntersectionObserver` + `requestAnimationFrame`) helpers that keep SSR content visible if JavaScript is disabled.
- `src/components/ThreeStepJourney.tsx` — Scroll-progress dotted truck route paired with numbered 3-step cards (horizontal curve on `md+`, vertical rail on mobile).
- `src/data/agrilink.ts` — Seed listings, weather hub forecasts (`WEATHER_HUBS`), initial farmer/buyer data, and hub directories.

---

## Design Tokens

Defined in `src/app/globals.css`:

- **Primary Emerald:** `#00652c` (`--ag-primary`) & `#005223` (`--ag-primary-hover`)
- **Fresh Mint & Wash:** `#c4edc6` (`--ag-mint-badge`), `#b2e7d2` (`--ag-mint-sidebar`), `#e4f5ea` (`--ag-mint-wash`)
- **Harvest Terracotta:** `#c5430f` (`--ag-terracotta`), `#9f3000` (`--ag-terracotta-dark`), `#fff1ed` (`--ag-terracotta-tint`)
- **Surfaces & Ink:** `#f4f4ef` (`--ag-surface-warm`), `#ffffff` (`--ag-surface`), `#1a1c19` (`--ag-ink`), `#3f493f` (`--ag-ink-muted`)
- **Accessibility:** Keyframe animations and marquee tracks honor `@media (prefers-reduced-motion: reduce)`.

---

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Create production build (`next build`) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint`) |
| `npx tsc --noEmit` | Run TypeScript type checks |

---

## Project Structure

```text
src/
├── app/
│   ├── buyer/
│   │   ├── browse/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── pickups/page.tsx
│   │   ├── profile/page.tsx
│   │   └── page.tsx
│   ├── farmer/
│   │   ├── harvests/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── pickups/page.tsx
│   │   ├── profile/page.tsx
│   │   └── page.tsx
│   ├── login/page.tsx
│   ├── produce/page.tsx
│   ├── signup/page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AgrilinkStore.tsx
│   ├── LandingMotion.tsx
│   ├── PortalShell.tsx
│   ├── QuickOrderModal.tsx
│   └── ThreeStepJourney.tsx
└── data/
    └── agrilink.ts
```
