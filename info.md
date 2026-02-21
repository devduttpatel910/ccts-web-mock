# CreditX — Architecture & Implementation Notes

## Architecture Overview
CreditX is a Next.js 14 (App Router) web application structured around a modern multi-page marketing site plus a live dMRV dashboard. The architecture balances a polished public-facing brand with a simulated IoT telemetry backend to support investor demos and product storytelling.

### Key Layers
- **App Router Pages (`/app`)**: Each route is an isolated page with server components by default, and client components where interactivity is required (dashboard, login, motion wrappers).
- **Shared UI (`/components`)**: Reusable UI primitives inspired by shadcn/ui (buttons, cards, inputs, badges), plus site-level UI (navbar, footer, bento grid utilities).
- **Telemetry API (`/app/api/telemetry/route.ts`)**: Simulated backend that mutates in-memory telemetry to mimic real device drift and variability.
- **Design System**: Tailwind CSS with custom tokens and a dark neon palette. Framer Motion powers transitions and micro-interactions.

## Tech Stack
- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS + shadcn/ui-style components
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Backend Simulation**: Next.js API Routes with in-memory state
- **Utility**: `clsx` + `tailwind-merge` for class composition

## Implementation Log (AI Decisions)
1. **Scaffolded project structure** using App Router conventions (`/app`, `/components`, `/lib`).
2. **Defined visual system** with deep slate background and neon cyan/lime accents, aligned to the "Cyber-Industrial meets Gen-Z bold" brief.
3. **Built shadcn-style primitives** to keep UI consistent without external CLI generation.
4. **Created multi-page routing** for Home, Products, Compliance, About, Dashboard, and Login.
5. **Implemented telemetry simulator** via `/api/telemetry` and a client-side polling loop that refreshes every 3 seconds.
6. **Designed dashboard** with bento cards, live charts, and real-time metrics to simulate dMRV SaaS behavior.
7. **Injected founder identity** into About page and Footer, styled as interactive social buttons.
8. **Added Framer Motion transitions** in a client wrapper to give pages kinetic movement without breaking SSR.
9. **Wrote production-ready documentation** for local setup, architecture, and deployment.

## File/Folder Map (High-Level)
- `app/` — App Router pages & layouts
- `app/api/telemetry/route.ts` — IoT simulator
- `components/ui/` — Button, Card, Input, Badge primitives
- `components/` — Navbar, Footer, Motion wrapper, Bento tiles
- `lib/utils.ts` — className utilities
- `styles/globals.css` — Tailwind + custom styles

## Notes on Extensibility
- API route can be swapped with real ingestion endpoints (MQTT, REST, or WebSocket).
- Dashboard polling can be upgraded to WebSockets for true live streaming.
- Auth can be replaced with NextAuth or a custom JWT flow.
