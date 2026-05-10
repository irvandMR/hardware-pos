# HardwarePOS — Build Phases

## Phase 1 — Foundation

**Goal:** Project scaffolded, design system applied, env files ready, database connected, auth working with a single seeded account.

### Tasks

- [ ] Initialize Next.js 16 project with TypeScript, Tailwind v4, shadcn/ui
- [ ] Create `.env.example` (committed) and `.env.local` (gitignored) with every env var:
  ```
  # Database (Neon PostgreSQL)
  DATABASE_URL=

  # Better Auth
  BETTER_AUTH_SECRET=        # Random 32+ char string — randomkeygen.com
  BETTER_AUTH_URL=           # http://localhost:3000 in dev

  # Seeded owner account
  SEED_OWNER_EMAIL=
  SEED_OWNER_PASSWORD=
  ```
- [ ] Add `.env.local` to `.gitignore`
- [ ] Set up Prisma v7 with Neon PostgreSQL (schema, config, `db.ts` client using `adapter-pg`)
- [ ] Apply `design-style-guide.md` tokens to `globals.css` (Vercel blue CSS variables, dark mode variables)
- [ ] Create root layout with Onest font, `QueryClientProvider`, `ThemeProvider` (next-themes, `attribute="class"`, `defaultTheme="system"`, `enableSystem`)
- [ ] Build collapsible sidebar layout with nav items: POS (default), Dashboard, Inventory, Sales History. Include dark mode toggle and user section at bottom.
- [ ] Build page header component (breadcrumb + page title + actions slot)
- [ ] Install JB Better Auth UI:
  `pnpm dlx shadcn@latest add https://better-auth-ui.desishub.com/r/auth-components.json`
- [ ] **Merge auth files into existing routes — do NOT overwrite existing `page.tsx` or `layout.tsx`. Edit and integrate.**
- [ ] Configure Better Auth for email/password only (no OAuth providers)
- [ ] Create `prisma/seed.ts` that:
  - Seeds 6 categories: Tools, Hardware, Paint, Plumbing, Electrical, Other
  - Creates the single owner account using `SEED_OWNER_EMAIL` + `SEED_OWNER_PASSWORD`
  - Is idempotent (safe to re-run with `upsert`)
- [ ] Add `"db:seed": "tsx prisma/seed.ts"` to `package.json` scripts
- [ ] Create protected route middleware (`middleware.ts`) — redirect unauthenticated users to `/auth/sign-in`
- [ ] Root `/` redirects to `/dashboard/pos`
- [ ] Build custom 404, error, and loading pages
- [ ] Verify: login works, protected routes redirect, dark mode toggle persists

### Dependencies

- Neon database created, `DATABASE_URL` set in `.env.local`
- Owner email + password chosen, set as `SEED_OWNER_EMAIL` / `SEED_OWNER_PASSWORD`

---

## Phase 2 — Inventory Management

**Goal:** Full product and category CRUD, low-stock flagging, seeded categories visible.

### Tasks

- [ ] Define full Prisma schema with models: `Category`, `Product`, `Sale`, `SaleItem`, `PaymentMethod` enum (CASH, MOBILE_MONEY, CARD)
- [ ] Run migration: `pnpm db:push && pnpm db:generate`
- [ ] Run seed: `pnpm db:seed` — verify 6 categories exist
- [ ] Install JB Data Table:
  `pnpm dlx shadcn@latest add https://jb.desishub.com/r/data-table.json`
- [ ] Build API routes (Route Handlers):
  - `GET /api/products` — paginated, filterable by category, searchable by name/SKU, returns `isLowStock` flag
  - `POST /api/products` — create product (name, SKU, categoryId, price, stockQty, lowStockThreshold)
  - `GET /api/products/[id]` — single product
  - `PATCH /api/products/[id]` — update product
  - `DELETE /api/products/[id]` — delete product
  - `GET /api/categories` — list all categories
- [ ] Build `/dashboard/inventory` page:
  - Data Table with columns: Name, SKU, Category, Price (IDR formatted), Stock Qty, Low Stock badge, Actions (Edit / Delete)
  - Search by name or SKU
  - Filter by category (dropdown)
  - Filter: show only low-stock items (toggle)
  - "Add Product" button → `/dashboard/inventory/new`
- [ ] Build `/dashboard/inventory/new` — form with fields: Name, SKU, Category (searchable select), Price (IDR), Stock Qty, Low Stock Threshold. React Hook Form + Zod validation.
- [ ] Build `/dashboard/inventory/[id]/edit` — same form pre-populated
- [ ] Delete confirmation dialog (shadcn AlertDialog)
- [ ] Low-stock badge: show warning badge inline when `stockQty ≤ lowStockThreshold`
- [ ] Empty state for inventory list (no products yet)
- [ ] Loading skeletons for inventory table

### Dependencies

- Phase 1 complete (auth + layout working)

---

## Phase 3 — POS Sale Screen

**Goal:** Cashier can search products, build a cart, complete a sale, and download a receipt.

### Tasks

- [ ] Build `/dashboard/pos` page layout:
  - Left panel (60%): product search + results grid
  - Right panel (40%): cart / order summary
  - On mobile: stacked (search → cart below)
- [ ] Product search bar (real-time, debounced 300ms):
  - `GET /api/products/search?q=` — returns name, SKU, price, stockQty, id
  - Show results as clickable product cards (name, SKU, price, stock badge)
  - "Out of Stock" products shown greyed out and non-clickable (stockQty = 0)
- [ ] Cart state management — use `useState` / `useReducer` (ephemeral per transaction, no persistence needed):
  - Add item (quantity defaults to 1)
  - Increment / decrement quantity
  - Remove item
  - Cart calculates running total live
- [ ] Cart panel displays:
  - Line items (product name, qty, unit price, subtotal — all in IDR)
  - Running total in large bold IDR format (cashier-readable)
  - "Clear Cart" button
- [ ] Payment method selector — three toggle buttons: Cash | Mobile Money | Card. Required field.
- [ ] Optional customer fields: Name (text input), Phone (text input). Collapsible section.
- [ ] "Complete Sale" button — disabled if cart is empty or no payment method selected
- [ ] `POST /api/sales` route handler:
  - Validates cart items against current stock
  - Creates `Sale` record + all `SaleItem` records in a Prisma transaction
  - Decrements `stockQty` for each product sold (also in the same transaction)
  - Returns the full saved sale with line items
- [ ] After successful sale:
  - Show success state (sale ID, total, payment method)
  - "Download Receipt" button (triggers PDF generation)
  - "New Sale" button clears cart and resets form
- [ ] Handle edge case: if a product's stock drops to 0 between search and checkout, return a clear error and block the sale

### Dependencies

- Phase 2 complete (products exist in DB)

---

## Phase 4 — Sales History & Dashboard

**Goal:** Cashier can review all past sales, view line items, and see today's performance at a glance.

### Tasks

- [ ] Build API routes:
  - `GET /api/sales` — paginated, filterable by date range + payment method, returns sale summary rows
  - `GET /api/sales/[id]` — single sale with full SaleItems
  - `GET /api/dashboard/stats` — today's total, today's transaction count, low-stock count, top 5 products this week, last 7 days daily revenue
- [ ] Build `/dashboard/sales` page:
  - Data Table: columns — Date/Time, Total (IDR), Payment Method (badge), Items Count, Customer Name (if any), Actions (View)
  - Date range filter (date picker — start / end)
  - Payment method filter (dropdown: All / Cash / Mobile Money / Card)
  - "Export Today's Sales PDF" button (top-right)
  - Empty state (no sales yet)
  - Loading skeletons
- [ ] Build `/dashboard/sales/[id]` page:
  - Sale metadata: date, payment method badge, customer name + phone (if captured)
  - Line items table: Product Name, Unit Price, Qty, Subtotal
  - Total row (bold, large)
  - "Download Receipt PDF" button
  - Back to Sales History button
- [ ] Build `/dashboard` page:
  - **Today's Total** metric card — large IDR total, transaction count subtitle
  - **Low Stock Alerts** metric card — count of products below threshold, link to inventory filter
  - **Top 5 Products This Week** — small table or ranked list (product name + units sold)
  - **Weekly Revenue Chart** — Recharts `BarChart`, last 7 days, Y-axis IDR, X-axis day label (Mon, Tue…)
  - Loading skeletons for all cards
  - Empty states for no-data scenarios

### Dependencies

- Phase 3 complete (sales exist in DB)

---

## Phase 5 — PDF Generation

**Goal:** Cashier can download a receipt after each sale and export a daily sales report.

### Tasks

- [ ] Install `@react-pdf/renderer`
- [ ] Build Receipt PDF template (`/components/pdf/ReceiptPdf.tsx`):
  - Shop name header (hardcoded or from env `NEXT_PUBLIC_SHOP_NAME`)
  - Sale ID, date, time
  - Line items table: Product | Qty | Unit Price | Subtotal
  - Total line (bold, larger)
  - Payment method
  - Customer name + phone (if captured)
  - Footer: "Thank you for your purchase"
  - Currency: IDR with comma-separated formatting (e.g. 25,000)
- [ ] Build Daily Sales Report PDF template (`/components/pdf/DailyReportPdf.tsx`):
  - Header: "Daily Sales Report — [Date]"
  - Summary: total revenue, transaction count, breakdown by payment method
  - Sales table: Time | Sale ID | Customer | Items | Payment | Total
  - Grand total row
- [ ] `GET /api/pdf/receipt/[saleId]` — server-side route that fetches the sale and streams a PDF response
- [ ] `GET /api/pdf/daily-report?date=YYYY-MM-DD` — fetches all sales for the given date and streams a PDF
- [ ] Wire "Download Receipt" buttons in POS success screen and sale detail page to `/api/pdf/receipt/[saleId]`
- [ ] Wire "Export Today's Sales PDF" in sales history to `/api/pdf/daily-report?date=today`
- [ ] Add env var `NEXT_PUBLIC_SHOP_NAME` to `.env.example` and `.env.local`

### Dependencies

- Phase 3 complete (sales data exists)

---

## Phase 6 — Polish & Deploy

**Goal:** App is production-ready, tested, and live on Vercel.

### Tasks

- [ ] Test all CRUD operations end-to-end (add product → make sale → check stock deducted → view in history)
- [ ] Test POS edge cases: out-of-stock block, empty cart submit block, stock-runs-out mid-checkout
- [ ] Test dark mode on every page
- [ ] Verify responsive layout on mobile (POS screen stack, sidebar collapse)
- [ ] Add `NEXT_PUBLIC_SHOP_NAME` to Vercel env vars
- [ ] **Run pre-deploy code review:** paste the prompt from `pre-deploy-review.md` (VibeKit repo root) into Claude Code. Address every Critical issue. Save report to `pre-deploy-review-report.md`.
- [ ] Set all environment variables in Vercel
- [ ] Deploy to Vercel
- [ ] Configure Cloudflare DNS + custom domain
- [ ] Run seed on production DB: `pnpm db:seed` (after setting production `DATABASE_URL`)
- [ ] Verify login works on production URL with seeded credentials
- [ ] Verify receipt PDF download works in production
- [ ] Verify dark mode persists across page reloads in production

### Production Checklist

- [ ] All env vars set in Vercel (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `SEED_OWNER_EMAIL`, `SEED_OWNER_PASSWORD`, `NEXT_PUBLIC_SHOP_NAME`)
- [ ] DB migration applied to production (`pnpm db:push`)
- [ ] DB seeded on production (categories + owner account)
- [ ] Login works on production URL
- [ ] Custom domain live with SSL
- [ ] Receipt PDF downloads correctly on production
- [ ] Dark mode toggle works and persists
- [ ] 404 and error pages styled
