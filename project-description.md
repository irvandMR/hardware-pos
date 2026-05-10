# HardwarePOS — Project Description

## What This App Does

HardwarePOS is a single-operator point-of-sale system for a small hardware shop in Uganda. The shop owner or cashier uses it to ring up sales, manage product inventory, review sales history, and monitor daily performance — all from a single in-shop device. There is no online store, no customer portal, and no multi-user access.

## Target Users

- **Primary user:** The shop owner / cashier — the sole operator of the system. Needs fast product lookup, a clear running total, and a simple way to complete a sale and print a receipt.

## Core Value Proposition

A lean, purpose-built POS that a solo hardware shop owner in Uganda can run entirely on one device with no subscription fees, no payment gateway complexity, and no feature bloat.

## User Roles & Permissions

- **Owner / Cashier:** Full access to every screen — POS, inventory, sales history, and dashboard. Single authenticated account, no role distinction needed.

## Features — Complete List

1. **POS Sale Screen** — The primary screen. Search products by name or SKU, add them to a cart, adjust quantities, see a live running total in IDR. Select payment method (Cash, Mobile Money, or Card). Optionally capture customer name and phone number. Complete the sale (deducts stock, persists to DB). Download a receipt PDF after completion.
2. **Product Inventory** — Paginated list of all products showing name, SKU, category, price (IDR), and current stock quantity. Create new products, edit price/stock/threshold, delete products. Low-stock badge shown inline when stock ≤ threshold.
3. **Low-Stock Alerts** — Each product has a configurable `lowStockThreshold`. When `stockQty ≤ lowStockThreshold`, the product is flagged with a warning badge in the inventory list and counted in the dashboard alert card.
4. **Sales History** — Paginated list of all past sales with date, total (IDR), payment method badge, item count, and customer name (if captured). Filter by date range and payment method. Click any row to view the full line-item breakdown. Export the current day's sales to a PDF report.
5. **Sale Detail View** — Shows all line items (product name, unit price, quantity, subtotal), payment method, customer details, and sale timestamp. Button to re-download the receipt PDF.
6. **Dashboard** — Overview screen with: today's sales total + transaction count, total low-stock product count, top 5 best-selling products this week (by quantity), and a bar chart of daily revenue for the last 7 days.
7. **Category Seed** — On first run, the database is seeded with 6 categories: Tools, Hardware, Paint, Plumbing, Electrical, Other.
8. **Dark Mode** — Full light/dark mode toggle, persistent per device.

## Data Model

- **Category**: `id (String cuid), name (String unique), createdAt (DateTime)`
- **Product**: `id (String cuid), name (String), sku (String unique), categoryId (String), price (Int — IDR, no decimals), stockQty (Int), lowStockThreshold (Int default 5), createdAt (DateTime), updatedAt (DateTime)`
- **Sale**: `id (String cuid), total (Int — IDR), paymentMethod (Enum: CASH | MOBILE_MONEY | CARD), customerName (String?), customerPhone (String?), createdAt (DateTime)`
- **SaleItem**: `id (String cuid), saleId (String), productId (String), productNameSnapshot (String), unitPrice (Int), quantity (Int), subtotal (Int)`

**Relationships:**
- A Product belongs to a Category (many-to-one).
- A Sale has many SaleItems (one-to-many).
- A SaleItem references a Product (many-to-one) and also stores a `productNameSnapshot` so the sale record is accurate even if the product is later edited or deleted.

## Pages / Screens

1. `/` — Redirects to `/auth/sign-in` (no public landing page)
2. `/auth/sign-in` — Login page (email + password, single account)
3. `/dashboard/pos` — **POS Sale Screen** — the default screen after login
4. `/dashboard` — Overview dashboard (stats, chart, top products, alerts)
5. `/dashboard/inventory` — Product list with search, category filter, low-stock filter
6. `/dashboard/inventory/new` — Add new product form
7. `/dashboard/inventory/[id]/edit` — Edit product (price, stock, threshold, name, SKU, category)
8. `/dashboard/sales` — Sales history list with date-range + payment method filters
9. `/dashboard/sales/[id]` — Single sale detail with line items + receipt PDF download

## Integrations

- **Auth:** Better Auth — email/password only. No OAuth. No email verification (single local account, seeded in DB).
- **Email:** None
- **Payments:** None (payment method is a tag on the sale record — no gateway)
- **File uploads:** None (text-only products)
- **PDF:** @react-pdf/renderer — receipt PDF per sale, daily sales report PDF
- **Charts:** Recharts — weekly revenue bar chart on dashboard
- **Dark mode:** Yes — next-themes + ThemeProvider

## JB Components to Install

- **JB Better Auth UI** (auth pages + Prisma auth schema):
  `pnpm dlx shadcn@latest add https://better-auth-ui.desishub.com/r/auth-components.json`
- **JB Data Table** (inventory list + sales history):
  `pnpm dlx shadcn@latest add https://jb.desishub.com/r/data-table.json`

## Out of Scope (v1)

- Multi-user or team access
- Customer-facing storefront or online ordering
- Payment gateway integration (Stripe, DGateway, Mobile Money API)
- Product images or file uploads
- Barcode scanner integration
- Supplier / purchase order management
- Tax calculation or VAT reporting
- Loyalty or customer account system
- Email receipts or SMS notifications
- Offline / PWA mode
