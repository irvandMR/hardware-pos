# HardwarePOS — Design Style Guide

> Single source of truth for all visual and interaction decisions in HardwarePOS. Reference this file before writing any UI code.
>
> **Aesthetic**: Modern Minimal (Linear / Vercel school) — bold numbers, clean surfaces, zero decoration
> **Scope**: POS Screen, Dashboard, Inventory, Sales History, Receipt PDF
> **Dark mode**: YES — full light/dark support via next-themes

---

## 1. Design Philosophy

HardwarePOS is a single-operator tool used by a cashier who needs to ring up sales quickly and read totals at a glance. The UI must feel **fast, legible, and focused** — nothing competes with the numbers.

**Three core principles:**

1. **Numbers first** — Sale totals, stock quantities, and revenue figures are the hero. They must be large, bold, and instantly readable from arm's length. Generous whitespace keeps them from feeling cluttered.
2. **Vercel blue as the action signal** — One saturated blue on a dark or near-white canvas. Blue means "do something" — complete sale, add product, filter. Everything else is neutral.
3. **Zero decoration** — No gradients, no rounded-corner overkill, no emoji in chrome. This is a tool, not an app store screenshot. It must feel like Vercel's dashboard: sharp, precise, quietly confident.

---

## 2. Typography

### Font Family

**Primary font: [Onest](https://fonts.google.com/specimen/Onest)** (Google Fonts)

Load via `next/font/google`:

```tsx
import { Onest } from "next/font/google";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});
```

Apply via `className={onest.variable}` on the root layout. Reference it in Tailwind config as the default sans font.

**Why Onest**: modern geometric sans with crisp numerals — critical for a POS system where totals, quantities, and prices must be instantly readable. Excellent at all weights. Open-source.

### Type Scale

| Style | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| `display` | 48px | 700 | 1.05 | -0.03em | POS running total, large hero numbers |
| `display-sm` | 36px | 700 | 1.1 | -0.02em | Dashboard today's total |
| `h1` | 30px | 600 | 1.2 | -0.015em | Page titles |
| `h2` | 24px | 600 | 1.25 | -0.01em | Section headings |
| `h3` | 20px | 600 | 1.3 | -0.005em | Card titles, modal titles |
| `h4` | 16px | 600 | 1.4 | 0 | List item titles, labels |
| `body-lg` | 16px | 400 | 1.55 | 0 | Descriptive text |
| `body` | 14px | 400 | 1.5 | 0 | Default dashboard body text |
| `body-sm` | 13px | 400 | 1.5 | 0 | Secondary info, table data |
| `caption` | 12px | 500 | 1.4 | 0.01em | Meta, timestamps, badges |
| `micro` | 11px | 600 | 1.3 | 0.04em | Uppercase labels, nav section headers |
| `tabular` | 14px | 500 | 1.5 | 0 | Prices, quantities — `font-variant-numeric: tabular-nums` |
| `pos-total` | 48px | 700 | 1.05 | -0.03em | POS cart running total — cashier must read at a glance |
| `stat-value` | 36px | 700 | 1.1 | -0.02em | Dashboard metric card values |

**Rules:**
- POS running total: always `pos-total` (48px / 700). Never smaller. This is the most important number in the app.
- Dashboard stat values: always `stat-value` (36px / 700).
- All money, quantities, and sale IDs: always `tabular-nums`.
- UI chrome headings: weight 600 max. Reserve 700 exclusively for the POS total and dashboard stats.
- Line-height tight (1.05–1.2) for display numbers, 1.5 for body copy.

---

## 3. Color Palette

### Primary (Vercel Blue)

| Token | Hex | Usage |
|-------|-----|-------|
| `primary-50` | `#F0F7FF` | Subtle backgrounds, selected row bg, focus ring bg |
| `primary-100` | `#D6EAFF` | Hover surfaces, soft highlights |
| `primary-500` | `#0080FF` | Secondary accents, links |
| `primary-600` | `#0070F3` | **Brand blue** — primary buttons, active nav state, CTAs, "Complete Sale" |
| `primary-700` | `#005FD1` | Button hover / pressed state |
| `primary-900` | `#003A80` | Deep emphasis (rarely used) |

### Neutrals (Zinc — Vercel-style)

| Token | Hex | Light Usage |
|-------|-----|-------------|
| `neutral-50` | `#FAFAFA` | Page background |
| `neutral-100` | `#F4F4F5` | Card rails, table header bg, muted surfaces |
| `neutral-200` | `#E4E4E7` | Borders, dividers, input outlines |
| `neutral-300` | `#D4D4D8` | Placeholder text on light, disabled borders |
| `neutral-400` | `#A1A1AA` | Placeholder, meta text, secondary icons |
| `neutral-500` | `#71717A` | Secondary text, captions |
| `neutral-600` | `#52525B` | Body text secondary |
| `neutral-700` | `#3F3F46` | Body text primary |
| `neutral-900` | `#18181B` | Headings, primary text |
| `white` | `#FFFFFF` | Cards, modals, sidebar (light mode) |

### Dark Mode Surfaces (Vercel-style near-black)

| Token | Hex | Dark Usage |
|-------|-----|------------|
| `dark-bg` | `#0A0A0A` | Page background in dark mode |
| `dark-surface` | `#111111` | Cards, sidebar, modal bg |
| `dark-surface-raised` | `#1A1A1A` | Hover surfaces, table header bg |
| `dark-border` | `#222222` | Borders, dividers |
| `dark-border-muted` | `#2A2A2A` | Subtle dividers |
| `dark-text-primary` | `#EDEDED` | Headings, primary text |
| `dark-text-secondary` | `#888888` | Body text secondary, captions |
| `dark-text-muted` | `#555555` | Placeholder, disabled text |

Apply via Tailwind's `dark:` prefix. The `ThemeProvider` uses `class` strategy (`attribute="class"`).

### Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `success-50` | `#ECFDF5` | In-stock badge bg, success toast bg |
| `success-600` | `#059669` | In-stock status, positive numbers, checkmarks |
| `warning-50` | `#FFFBEB` | Low-stock badge bg, alert backgrounds |
| `warning-600` | `#D97706` | Low-stock warning text, alert icons |
| `error-50` | `#FEF2F2` | Out-of-stock badge bg, error toast bg |
| `error-600` | `#DC2626` | Out-of-stock, destructive actions, errors |
| `info-50` | `#EFF6FF` | Info banner bg |
| `info-600` | `#2563EB` | Info text, Mobile Money badge |

### POS & Inventory Status Badge Colors

| Status | Background | Text | Usage |
|--------|-----------|------|-------|
| In Stock | `success-50` | `success-600` | Stock level normal |
| Low Stock | `warning-50` | `warning-600` | `stockQty ≤ lowStockThreshold` |
| Out of Stock | `error-50` | `error-600` | `stockQty = 0` |
| Cash | `neutral-100` | `neutral-700` | Payment method tag |
| Mobile Money | `info-50` | `info-600` | Payment method tag |
| Card | `primary-50` | `primary-700` | Payment method tag |

**No gradients anywhere in app UI.** Flat surfaces, border hierarchy.

---

## 4. Spacing

**8px base grid.** All spacing is a multiple of 4.

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Badge padding, tight gaps |
| `space-2` | 8px | Between related inline elements |
| `space-3` | 12px | Input internal padding |
| `space-4` | 16px | Standard gap between components |
| `space-5` | 20px | Card internal padding (small) |
| `space-6` | 24px | Card internal padding (default) |
| `space-8` | 32px | Between sections within a page |
| `space-10` | 40px | Section separators |
| `space-12` | 48px | Large section breaks |

**Page-level:**
- Content max-width: `1280px`, `px-8` desktop, `px-4` mobile
- Sidebar width: `256px` expanded, `72px` collapsed
- Main content top padding: `24px` below header
- Section-to-section gap: `32px`

**POS Screen specifics:**
- Left product panel: `60%` width desktop, full-width mobile
- Right cart panel: `40%` width desktop, full-width below cart toggle on mobile
- Cart total block internal padding: `32px` — the total must breathe

**Density: Comfortable.** Table rows `48px` tall. POS product cards `64px` min-height. Never cramped.

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 6px | Inputs, small chips, badges |
| `radius` | 8px | **Default** — buttons, cards, small modals |
| `radius-md` | 10px | Medium cards |
| `radius-lg` | 12px | Main dashboard cards, table containers, POS panels |
| `radius-xl` | 16px | Modal outer shell, large feature cards |
| `radius-full` | 9999px | Avatars, status dots |

**Rule**: Never mix radius values within a single container.

---

## 6. Shadows & Elevation

```
shadow-xs:    0 1px 2px 0 rgba(0, 0, 0, 0.06)
shadow-sm:    0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px -1px rgba(0, 0, 0, 0.04)
shadow-md:    0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.04)
shadow-lg:    0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04)
shadow-xl:    0 20px 25px -5px rgba(0, 0, 0, 0.10), 0 8px 10px -6px rgba(0, 0, 0, 0.04)

shadow-focus: 0 0 0 3px rgba(0, 112, 243, 0.20)   // Blue focus ring — matches brand
```

**Usage:**
- Cards on page: `shadow-xs` + `border border-neutral-200` (light) / `border-dark-border` (dark)
- Hover on interactive cards: `shadow-sm`
- Dropdowns & popovers: `shadow-md` + border
- Modals: `shadow-xl`
- Focus rings: `shadow-focus`, never browser default outline
- Inputs: NO shadow — border only

**Dark mode**: reduce shadow opacity by ~50% (shadows are less visible on dark surfaces anyway).

---

## 7. Component Specifications

### 7.1 Buttons

**Primary Button ("Complete Sale", "Add Product", "Save")**
- Background: `primary-600` (`#0070F3`)
- Text: White, 14px weight 500
- Height: `40px` default, `36px` sm, `48px` lg
- Horizontal padding: `16px`
- Border radius: `radius` (8px)
- Hover: `primary-700`
- Active: `primary-700` + `scale(0.98)`
- Focus: `shadow-focus` ring
- Disabled: `neutral-200` bg, `neutral-400` text
- Loading: spinner inside, text stays

**POS "Complete Sale" button specifically:**
- Use the `lg` variant (`48px` tall, full-width in cart panel)
- Text: "Complete Sale" — 15px weight 600
- Must be visually dominant at the bottom of the cart panel

**Secondary Button (Outline)**
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Text: `neutral-900` / `dark-text-primary`, 14px weight 500
- Hover: `neutral-50` bg

**Ghost Button**
- Background: Transparent
- Text: `neutral-700`, 14px weight 500
- Hover: `neutral-100` bg

**Destructive Button (Delete product)**
- Background: `error-600`
- Text: White
- Hover: `#B91C1C`

**Payment Method Toggle Buttons (POS screen)**
- Three equal-width toggle buttons: Cash | Mobile Money | Card
- Unselected: outline style (`neutral-200` border, `neutral-700` text)
- Selected: `primary-600` bg, white text, no border
- Height: `44px` (larger touch target for POS use)
- Radius: `radius` (8px)
- Group border radius: `radius` on outer corners, flush between siblings

---

### 7.2 Inputs

- Height: `40px`
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Radius: `radius-sm` (6px)
- Padding: `12px` horizontal
- Text: `14px`, `neutral-900` / `dark-text-primary`
- Placeholder: `neutral-400` / `dark-text-muted`
- Focus: `primary-600` border + `shadow-focus` ring, no outline
- Disabled: `neutral-50` bg, `neutral-400` text
- Invalid: `error-600` border, error message below (13px, `error-600`)
- Label above: `13px` weight 500, `neutral-700` / `dark-text-secondary`, `8px` gap to input

**POS Search Input (product search bar)**
- Larger: height `48px` for easy tapping
- Left icon: `Search` from Lucide, `neutral-400`, `16px`
- Prominent — this is the cashier's primary interaction point
- Real-time search as user types (debounced 300ms)
- Radius: `radius` (8px)

**Textarea**: same as input, `min-height: 96px`, resize vertical only.

---

### 7.3 Cards

**Default Card**
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Radius: `radius-lg` (12px)
- Shadow: `shadow-xs`
- Padding: `24px`

**Metric Card (Dashboard KPI — Today's Total, Low Stock Count)**
- Label: `caption` uppercase `neutral-500` tracking-wider
- Value: `stat-value` (36px weight 700) `neutral-900` / `dark-text-primary`, `tabular-nums`
- Sub-label: `13px` `neutral-500`, e.g. "transactions today"
- Icon: top-right, `20px`, `neutral-400`
- Border left accent (optional): `3px solid primary-600` for the revenue card

**POS Cart Panel (right side of POS screen)**
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Radius: `radius-lg`
- Full-height sticky panel
- Running total block at bottom: `32px` padding, `border-t neutral-200`
- Total label: `caption` uppercase `neutral-500`
- Total value: `pos-total` (48px weight 700) `neutral-900` / `dark-text-primary`, tabular-nums, right-aligned

**POS Product Result Card (search results)**
- Height: `64px` min
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Hover: `neutral-50` / `dark-surface-raised` bg + `shadow-xs`
- Radius: `radius` (8px)
- Layout: Product name (14px 600) + SKU (12px neutral-500) | Price (14px 500 tabular) + stock badge — right aligned
- Out-of-stock: `opacity-50`, `cursor-not-allowed`, no hover effect

---

### 7.4 Tables

- Header row: `bg-neutral-100` / `bg-dark-surface-raised`, `13px` weight 600 `neutral-600` uppercase tracking-wider, `48px` tall
- Body row: `52px` tall, `14px` `neutral-700` / `dark-text-secondary`
- Border bottom between rows: `1px solid neutral-100` / `dark-border-muted`
- Hover row: `bg-neutral-50` / `bg-dark-surface-raised`
- Selected row: `bg-primary-50` / `bg-primary-900/10`
- First column padding: `24px` left
- Last column padding: `24px` right
- Amount columns: always right-aligned, `tabular-nums`
- Sticky header when scrolling
- Zebra striping: off

**Row actions:** icon button (`Edit`, `Trash2`) revealed on hover. Align right.

---

### 7.5 Status Badges

- Height: `24px`
- Padding: `4px 10px`
- Radius: `radius-full`
- Font: `12px` weight 500
- Dot: `6px` circle, `6px` right margin (for stock status badges)
- Background + text: see §3 POS Status Colors

**Payment Method Badges (Sales History):**

```
Cash:         bg-neutral-100  text-neutral-700
Mobile Money: bg-info-50      text-info-600
Card:         bg-primary-50   text-primary-700
```

**Stock Status Badges (Inventory):**

```
In Stock:     bg-success-50  text-success-600  ● (green dot)
Low Stock:    bg-warning-50  text-warning-600  ● (amber dot)
Out of Stock: bg-error-50    text-error-600    ● (red dot)
```

---

### 7.6 Sidebar (Dashboard Navigation)

- Width: `256px` expanded, `72px` collapsed
- Background: White / `dark-surface`
- Border right: `1px solid neutral-200` / `dark-border`
- Padding: `16px`
- Logo / Shop Name block: `64px` tall, bottom border
- Nav items: POS (⚡), Dashboard (LayoutDashboard), Inventory (Package), Sales History (Receipt)
- Nav item height: `40px`, padding `10px 12px`, radius `radius`
- Active: `bg-primary-50` / `bg-primary-600/10`, `text-primary-700`, icon `primary-600`
- Hover: `bg-neutral-100` / `bg-dark-surface-raised`
- Icon: `18px`, `neutral-500` default, `primary-600` active
- Text: `14px` weight 500
- Collapsed mode: icon only, no text
- Bottom section: dark mode toggle + user initials avatar

**POS nav item should feel like "home"** — label it "New Sale" in the nav, not "POS".

---

### 7.7 Top Bar / Page Header

- Height: `64px`
- Background: White / `dark-surface`
- Border bottom: `1px solid neutral-100` / `dark-border-muted`
- Padding: `0 32px`
- Left: page title (`h1`) with optional breadcrumb above it
- Right: actions slot (e.g. "Export PDF" button, "Add Product" button)
- Sticky on scroll

---

### 7.8 Modals & Dialogs

- Overlay: `rgba(0, 0, 0, 0.5)` + `backdrop-blur-sm`
- Modal: max-width `512px` default, `640px` lg
- Background: White / `dark-surface`
- Border: `1px solid neutral-200` / `dark-border`
- Radius: `radius-xl` (16px)
- Shadow: `shadow-xl`
- Header padding: `24px 24px 16px`
- Body padding: `16px 24px`
- Footer padding: `16px 24px 24px`, right-aligned buttons, `12px` gap
- Open: `scale(0.96) opacity-0 → scale(1) opacity-1`, `200ms ease-out`

**Delete Confirmation Dialog:** use `shadcn AlertDialog`. Destructive button (`error-600`) on the right.

---

### 7.9 Toasts / Notifications

Using Sonner:
- Bottom-right position
- White / `dark-surface` bg, `shadow-lg`, border
- Radius: `radius` (8px)
- Padding: `14px 16px`
- Auto-dismiss: `4s`
- Success (sale complete): green checkmark, "Sale completed — IDR 25,000"
- Error: red x, clear message
- Warning (low stock after sale): amber, "3 items are now low in stock"

---

### 7.10 Empty States

- Vertically centered in container
- Icon: `48px`, `neutral-300` inside a `72×72` `neutral-100` circle
- Title: `h3` `neutral-900`
- Description: `body` `neutral-500`, max-width `360px`, centered
- CTA button below, `24px` top margin

**Specific empty states:**
- No products yet: Package icon, "Add your first product to get started", "Add Product" button
- No sales yet: Receipt icon, "No sales recorded yet. Head to New Sale to get started."
- No sales matching filter: Filter icon, "No sales match your filters. Try a wider date range."

---

### 7.11 Forms

- Field vertical gap: `20px`
- Field label: `13px` weight 500 `neutral-700`
- Helper text: `12px` `neutral-500`, below input
- Section group divider: `border-t neutral-200`, `32px` top margin
- Form footer: right-aligned Cancel (ghost) + Save (primary)
- Validation: React Hook Form + Zod, inline errors below field (`12px` weight 500 `error-600`)
- Disable submit during `isSubmitting`, show spinner inside button

**IDR Price Input:**
- Number input only (no decimals — `step="1"` or use an integer input)
- Prefix label: `USh` or `IDR` in a left adornment
- Display with comma separation in preview but store as raw integer

---

## 8. Iconography

**Library:** [Lucide Icons](https://lucide.dev) (`lucide-react`)

**Sizing:**
- Nav icons: `18px`
- Inline with body: `14px`
- Icon buttons: `18px`
- Empty state icons: `48px`
- Dashboard card icon: `20px`

**Color rules:**
- Default: `neutral-500`
- Active/selected: `primary-600`
- Inside primary button: white
- Destructive: `error-600`

**Key icons to use:**
- New Sale / POS: `Zap` or `ShoppingCart`
- Inventory: `Package`
- Sales History: `Receipt`
- Dashboard: `LayoutDashboard`
- Low stock alert: `AlertTriangle` (`warning-600`)
- Download PDF: `Download`
- Complete Sale: `CheckCircle`
- Search: `Search`
- Edit: `Pencil`
- Delete: `Trash2`
- Dark mode toggle: `Moon` / `Sun`

**Stroke width:** `2` everywhere. Never mix.

---

## 9. Motion & Animation

| Transition | Duration | Easing |
|-----------|----------|--------|
| Button press | `100ms` | `ease-out` |
| Hover state | `150ms` | `ease-out` |
| Dropdown / popover | `150ms` | `ease-out` |
| Modal enter | `200ms` | `ease-out` |
| Modal exit | `150ms` | `ease-in` |
| Page transition | `300ms` | `ease-out` |
| Toast slide | `250ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |

**Do:** `transition-colors` on all interactive elements. Skeleton shimmer for loading.
**Don't:** Spring animations, rotation/flip, anything > 400ms, bouncy easing.

---

## 10. POS Screen Layout — Specific Guidance

The POS screen is the most-used surface in the app. Apply these rules specifically:

**Desktop (≥ 1024px):**
```
[Sidebar 256px] | [Left: Product Search 60%] | [Right: Cart Panel 40%]
```
- Left panel: search bar at top, product result cards scrollable below
- Right panel: cart items (scrollable), totals block sticky at bottom, "Complete Sale" full-width below total

**Mobile (< 1024px):**
```
[Sidebar collapsed to icon bar or bottom nav]
[Full-width: Search]
[Full-width: Cart toggle button showing item count + total]
  → Tapping opens cart as a bottom sheet / drawer
```

**Cart total block** (always visible at bottom of cart panel):
```
──────────────────────────────
Items: 4
TOTAL                USh 87,000
[        Complete Sale       ]
```
- "TOTAL" label: `caption` uppercase `neutral-500`
- `USh 87,000`: `pos-total` (48px / 700) right-aligned — this is the largest text in the app
- Separate line for item count (subtle, `body-sm neutral-500`)
- "Complete Sale" button: full-width, `primary-600`, height `48px`

---

## 11. Currency Formatting

All IDR amounts in the UI must be formatted as:
- **No decimals** — integers only
- **Comma-separated thousands** — e.g. `1,250,000` not `1250000`
- **Prefix with `USh`** in most contexts, or just the number in table cells (column header already says currency)

Utility function to add to `lib/utils.ts`:

```ts
export function formatIDR(amount: number): string {
  return `USh ${amount.toLocaleString("en-UG", { maximumFractionDigits: 0 })}`;
}

export function formatNumber(amount: number): string {
  return amount.toLocaleString("en-UG", { maximumFractionDigits: 0 });
}
```

Use `formatIDR()` for:
- POS running total
- Dashboard metric cards
- Receipt PDF totals
- Toast messages after sale completion

Use `formatNumber()` for:
- Table cells in "Amount" columns (prefix in column header)
- Subtotals within line items

**Never hardcode `$`, `IDR`, or any other currency symbol.**

---

## 12. Receipt PDF Template

PDFs use `@react-pdf/renderer` with `StyleSheet`. Keep PDF style closely aligned with dashboard tokens but adapted for print.

**PDF palette:**
- Text primary: `#18181B`
- Text secondary: `#52525B`
- Muted: `#A1A1AA`
- Borders/dividers: `#E4E4E7`
- Brand accent: `#0070F3` (Vercel blue — for shop name header accent bar)

**PDF typography:**
- Shop name: `18px` weight `700`
- Section headings: `10px` weight `700` uppercase, `letterSpacing: 0.5`
- Body / line items: `9px` weight `400`
- Total row: `12px` weight `700`, tabular-nums
- Subtotals: `9px` tabular-nums

**PDF layout:**
- Page size: A5 (receipt), or a narrow 80mm thermal receipt width variant
- Page padding: `32px`
- Section gap: `16px`
- Divider line: `0.5px` `#E4E4E7`

**Receipt structure:**
1. Header: Shop name (bold) + address/phone (if set via `NEXT_PUBLIC_SHOP_NAME`)
2. Divider
3. Sale metadata: Receipt #[ID], Date, Time, Payment method
4. Customer (if captured): Name, Phone
5. Divider
6. Line items table: Product | Qty | Unit Price | Subtotal (right-aligned)
7. Divider
8. Total row: **TOTAL** | **USh XX,XXX** (bold, larger)
9. Divider
10. Footer: "Thank you for your business."

**Daily Report PDF structure:**
1. Header: "Daily Sales Report — [Date]"
2. Summary box: Total Revenue (large), Transaction Count, breakdown by payment method (Cash / Mobile Money / Card)
3. Sales table: Time | Sale ID | Customer | Items | Payment | Total
4. Grand Total row

---

## 13. Tailwind Configuration

Extend `tailwind.config.ts`:

```ts
theme: {
  extend: {
    fontFamily: {
      sans: ["var(--font-onest)", "system-ui", "sans-serif"],
    },
    colors: {
      primary: {
        50:  "#F0F7FF",
        100: "#D6EAFF",
        500: "#0080FF",
        600: "#0070F3",
        700: "#005FD1",
        900: "#003A80",
      },
    },
    boxShadow: {
      xs:    "0 1px 2px 0 rgba(0,0,0,0.06)",
      focus: "0 0 0 3px rgba(0, 112, 243, 0.20)",
    },
    borderRadius: {
      DEFAULT: "0.5rem",
    },
  },
}
```

For neutrals, use Tailwind's built-in `zinc` scale directly (`text-zinc-700`, `bg-zinc-50`) — matches exactly.

For dark mode, use `darkMode: "class"` in `tailwind.config.ts`.

---

## 14. Dark Mode Implementation

```tsx
// Root layout
import { ThemeProvider } from "next-themes";

<ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
  disableTransitionOnChange
>
  {children}
</ThemeProvider>
```

**Key dark mode class overrides to define in `globals.css`:**

```css
:root {
  --bg-page: #FAFAFA;
  --bg-surface: #FFFFFF;
  --bg-surface-raised: #F4F4F5;
  --border: #E4E4E7;
  --text-primary: #18181B;
  --text-secondary: #52525B;
  --text-muted: #71717A;
}

.dark {
  --bg-page: #0A0A0A;
  --bg-surface: #111111;
  --bg-surface-raised: #1A1A1A;
  --border: #222222;
  --text-primary: #EDEDED;
  --text-secondary: #888888;
  --text-muted: #555555;
}
```

Apply these via Tailwind's `[--bg-surface:var(--bg-surface)]` pattern or reference directly in class utilities. The goal: any component using `bg-[var(--bg-surface)]` automatically switches between light and dark.

---

## 15. Accessibility

- Minimum touch target: `40×40px` desktop, `44×44px` mobile
- Payment method toggle buttons: `44px` tall (cashier may be using touchscreen)
- Color contrast: `4.5:1` for body text, `3:1` for large text and UI
- Focus rings: always visible (`shadow-focus`), never removed
- Icons alone: include `aria-label` or `sr-only` text
- Form fields: always have `<label>` linked via `htmlFor`
- Status badges: include text + dot, never color alone
- POS total: ensure it's announced to screen readers as a live region (`aria-live="polite"`)

---

## 16. Do's & Don'ts

**Do:**
- Use `tabular-nums` for every number that changes (totals, prices, quantities, counts)
- Make the POS total the largest, boldest thing on screen — 48px / 700 always
- Use Vercel blue (`#0070F3`) only for action — buttons, active states, CTAs
- Keep dark mode surfaces near-black (`#0A0A0A`) — not dark grey
- Rely on zinc neutrals + borders for hierarchy; shadows are accents, not structure
- Use `formatIDR()` for all money display — never hardcode currency symbols
- Seed categories on first run; never make the user create them manually

**Don't:**
- Use gradients anywhere in app UI
- Use font weight > 700 (700 is reserved for POS total and dashboard stats)
- Hardcode `$`, `IDR`, or `IDR` as a raw string — use the utility function
- Make the "Complete Sale" button anything less than full-width and visually dominant
- Put the POS search input below the fold — it must be the first thing the cashier sees
- Show stock quantity in the POS search results as a raw number without context (always pair with a badge: In Stock / Low Stock / Out of Stock)
- Use emoji in any UI chrome
- Mix border-radius values within a single container
