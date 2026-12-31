# Agrilink — Produce Exchange

A direct farm-to-market produce exchange connecting verified smallholder cooperatives and market buyers across Ghana with standardized crate weights, 4-digit pickup PIN verification, Mobile Money settlement tracking, and weather-informed harvest planning.


## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Language:** React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Icons & Typography:** `lucide-react` `1.96.0`, `Outfit`, `Instrument Sans`, `Red Hat Mono` (loaded via `next/font/google`)

---

## Application Routes

### Public & Authentication
- `/` — Landing page featuring a pointer-tracked and scroll-tilted 3D split hero pass stack with an arched sunlit backdrop and Z-floating PIN seal, dual-row 3D marquee, `SolareStage3D` concentric orbital typography rings and 3D flip-to-reveal arch showcase, pointer-tilted `#features` and `#portals` cards, bi-directional scroll-driven 3-step journey (`ThreeStepJourney`), 3D `#regional-weather` gallery and weather cards, interactive `#faq` flip-up accordion, `Tilt3D` Monday digest signup, 3D CTA/footer reveals, and view-only/authenticated Quick Order modal.
- `/produce` — Standalone public Produce Market view with no workspace side navigation bar; supports category filters and search in view-only mode for guests and requires account creation or login before completing transactions.
- `/login` — Split sign-in portal with `Farmer` and `Buyer` role switching and password visibility toggle.
- `/signup` — 2-step onboarding flow (`Step 1` account & role selection, `Step 2` farmer cooperative or buyer sourcing setup persisted directly into active profile state).

### Farmer Workspace
- `/farmer` — Farmer overview dashboard (`Today's overview` metrics, farm-gate open/pause toggle, quick actions bar, tabbed pending orders / live harvests / pickup slots, and New Harvest modal).
- `/farmer/orders` — Filterable buyer order requests (`All`, `Pending`, `Confirmed`, `Completed`, `Declined`) with search, confirmation/decline feedback notes, and status progression.
- `/farmer/harvests` — Status-coded harvest inventory (`Live`, `Low Stock`, `Paused`) with image file upload preview, edit listing modal, stock counters, and verified badge status.
- `/farmer/pickups` — Split perforated driver handover pass, pickup queue filters, 4-digit PIN verification form (`Confirm & Release Crates`), collection hub status toggles, and Add Pickup Window modal.
- `/farmer/profile` — Editable farm & contact settings, grown-crop pills, payout reference details, and SMS/push notification switches.

### Buyer Workspace
- `/buyer` — Buyer workspace overview displaying monthly purchase summary, active handover PIN card, order status tabs (`Upcoming Pickups`, `Pending Approval`, `Delivered`), and saved-farm Quick Order cards.
- `/buyer/browse` — Produce marketplace with live lot/hub summary tiles, category & `Saved` favorite filters, search bar, heart bookmarking, `ListingDetailModal` (price trends, weather outlook, reviews & reporting), and `QuickOrderModal`.
- `/buyer/orders` — Buyer order history (`All`, `Confirmed`, `Pending`, `Completed`, `Declined`) with protected farmer contact details revealed on confirmation, farmer feedback notes, 1–5 star ratings/reviews, cancel, and 1-click reorder actions.
- `/buyer/pickups` — Collection schedule with perforated handover ticket pass, interactive PIN selector, clipboard copy button, and `BUYER_HUBS_DIRECTORY`.
- `/buyer/profile` — Editable buyer business details, regularly sourced produce chips, settlement details, and SMS/weather alert toggles.

### Administrator Workspace
- `/admin/login` — Dedicated hidden Administrator sign-in route accessed by tapping the `Agrilink.` brand logo 6 times consecutively.
- `/admin` — Exchange governance overview with KPI cards, regional severe-weather broadcast editor (`Aburi`, `Kumasi`, `Ejisu`, `Techiman`), open moderation summary, and demo state reset.
- `/admin/users` — Role-filtered user directory (`Farmers`, `Buyers`, `Pending Verification`, `Suspended`) with cooperative verification approval and account suspension controls.
- `/admin/moderation` — Moderation queue for reported produce listings and buyer reviews with hide, restore, and dismiss actions.
- `/admin/logs` — Searchable chronological audit log tracking order transitions, pickup PIN verifications, listing updates, verification decisions, moderation actions, and weather alerts.

---

## Core Architecture & Components

- `src/components/AgrilinkStore.tsx` (`AgrilinkProvider`, `useAgrilink`) — Client-side React Context state persisted to `localStorage` (`agrilink_exchange_v2`), synchronizing farmer listings, buyer orders, pickup slots, buyer reviews, content reports, notifications, weather advisories, and audit logs across all 3 roles (`farmer`, `buyer`, `admin`).
- `src/components/PortalShell.tsx` — Fixed desktop `#00652c` emerald sidebar, sticky mobile header, RBAC access-control guard, live weather badge, and in-app notification drawer wrapping farmer, buyer, and administrator routes.
- `src/components/ListingDetailModal.tsx` — Detailed produce inspection modal showing verification status, SVG price-trend sparkline, hub weather advisory, contact-privacy protection banner, pickup slots, buyer reviews, and moderation reporting.
- `src/components/QuickOrderModal.tsx` — Reusable crate quantity, farmer pickup slot selector, and order request submission modal.
- `src/components/LandingMotion.tsx` — Bi-directional `RevealOnScroll` (Web Animations API replaying directional 3D `flip-up`, `tilt-in`, `depth-pop`, `sprout`, `slide-left`, and `clip-arch` entrances on scroll down and scroll up), pointer-tracked `Tilt3D` (with specular sheen and Z-elevation), continuous `ScrollDepth3D` viewport-relative 3D parallax, and bi-directional `CountUpMetric` helpers that keep SSR content visible if JavaScript is disabled.
- `src/components/SolareStage3D.tsx` — Interactive 3D orbital typography rings (`SVG <textPath>`) on a scroll-and-pointer-tilted 3D plane paired with a pointer-reactive hover/tap 180-degree 3D flip-to-reveal sunlit harvest sanctuary arch card with layered Z-planes.
- `src/components/ThreeStepJourney.tsx` — Bi-directional scroll-progress dotted truck route that advances down and reverses up across a 3D-tilted SVG path, paired with numbered `Tilt3D` 3-step cards (horizontal curve on `md+`, vertical rail on mobile).
- `src/data/agrilink.ts` — Seed listings, weather hub forecasts (`WEATHER_HUBS`), initial farmer/buyer data, and hub directories.

---

## Design Tokens

Defined in `src/app/globals.css`:

- **Primary Emerald:** `#00652c` (`--ag-primary`) & `#005223` (`--ag-primary-hover`)
- **Fresh Mint & Wash:** `#c4edc6` (`--ag-mint-badge`), `#b2e7d2` (`--ag-mint-sidebar`), `#e4f5ea` (`--ag-mint-wash`)
- **Harvest Terracotta:** `#c5430f` (`--ag-terracotta`), `#9f3000` (`--ag-terracotta-dark`), `#fff1ed` (`--ag-terracotta-tint`)
- **Surfaces & Ink:** `#f4f4ef` (`--ag-surface-warm`), `#ffffff` (`--ag-surface`), `#1a1c19` (`--ag-ink`), `#3f493f` (`--ag-ink-muted`)
- **Accessibility & Motion:** All bi-directional scroll reveals, `ScrollDepth3D` parallax, orbital rings, hover glare/tilt, and mobile GPU layer scaling respect `@media (prefers-reduced-motion: reduce)` and preserve SSR visibility without JavaScript.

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
│   ├── admin/
│   │   ├── login/page.tsx
│   │   ├── logs/page.tsx
│   │   ├── moderation/page.tsx
│   │   ├── users/page.tsx
│   │   └── page.tsx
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
│   ├── AgrilinkLogo.tsx
│   ├── AgrilinkStore.tsx
│   ├── LandingMotion.tsx
│   ├── ListingDetailModal.tsx
│   ├── PortalShell.tsx
│   ├── QuickOrderModal.tsx
│   ├── SolareStage3D.tsx
│   └── ThreeStepJourney.tsx
└── data/
    └── agrilink.ts
```
