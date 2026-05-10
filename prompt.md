# Claude Code — HardwarePOS Build Prompt

Read the following files in order before doing anything:

1. `master_prompt.md` — Your tech stack rules, Prisma v7 patterns, and coding standards. Follow EXACTLY.
2. `design-style-guide.md` — The visual design system for HardwarePOS. Apply to every component you build.
3. `jb-components.md` — The JB component reference. Use these components before writing from scratch.
4. `project-description.md` — What we are building. Every decision must align with this.
5. `project-phases.md` — The build plan. Work through phases in order.

---

## Rules

- Work through **ONE phase at a time**. Complete all tasks in a phase before moving to the next.
- After completing each phase, **stop and confirm with me** before proceeding.
- Follow `design-style-guide.md` tokens exactly — Vercel blue (`#0070F3`), Onest font, zinc neutrals, dark mode via `class` strategy.
- Use **Prisma v7** patterns (NOT v6). See `master_prompt.md` for the exact setup.
- Use **React Query** for all data fetching. Never `useEffect` for data.
- Use **React Hook Form + Zod** for all forms.
- Use **API Routes (Route Handlers)** for all server-side logic.
- Use **@react-pdf/renderer** for PDF generation. Never jsPDF.
- Use **Recharts** for the weekly revenue bar chart.
- **Before building auth or data tables from scratch — check `jb-components.md` and install the relevant component first.**
- Currency: always **IDR integers**, formatted via `formatIDR()` from `lib/utils.ts`. Never hardcode `$` or `IDR`.
- The POS total must always render at **48px / weight 700** — the cashier must read it at a glance.

---

## Critical Implementation Notes

### Auth
- Better Auth with **email/password only** — no OAuth, no email verification flow.
- Single owner account seeded via `prisma/seed.ts` using `SEED_OWNER_EMAIL` + `SEED_OWNER_PASSWORD` env vars.
- No Resend — no email needed.

### POS Cart
- Cart state is **ephemeral** (`useState` / `useReducer`) — no localStorage, no Zustand. It resets after each sale.
- Do NOT install the Zustand Cart JB component for the POS cart — that's for e-commerce persistent carts.

### Sale Completion
- `POST /api/sales` must run in a **Prisma transaction**: create `Sale`, create all `SaleItems`, decrement `stockQty` for each product.
- If `stockQty` would go negative for any item, abort the transaction and return a clear error.

### Seed
- `prisma/seed.ts` must be idempotent — safe to re-run.
- Seeds: 6 categories (Tools, Hardware, Paint, Plumbing, Electrical, Other) + 1 owner account.
- Add `"db:seed": "tsx prisma/seed.ts"` to `package.json`.

### Dark Mode
- `ThemeProvider` from `next-themes`, `attribute="class"`, `defaultTheme="system"`, `enableSystem`.
- Dark surfaces: `#0A0A0A` (page), `#111111` (cards/sidebar). Not dark grey — near-black.

---

## Start

Begin with **Phase 1 — Foundation** from `project-phases.md`. Read the phase tasks and execute them in order.
