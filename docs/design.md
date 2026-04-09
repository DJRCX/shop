# 🎨 `design.md` — Frontend Architecture & UI/UX Blueprint

> **Project:** B2C E-Commerce MVP (Frontend-Only)  
> **Stack:** Next.js 14+ (App Router) • TypeScript • Tailwind CSS • Zustand • `shadcn/ui` • Zod  
> **Constraint:** No backend/DB. All data persists via `localStorage`. Demo-only environment.  
> **Version:** 1.0 (Locked for Development)

---

## 📐 1. Design Principles
| Principle | Implementation |
|-----------|----------------|
| **Mobile-First** | Breakpoints: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px` |
| **BDT-First Localization** | `৳` symbol, `bn-BD` number formatting, right-aligned decimals |
| **Zero-Backend Reality** | Explicit UI disclaimer, graceful fallbacks, `localStorage` sync warnings |
| **Component-Driven** | Atomic → Molecule → Organism → Template → Page |
| **Light-Only MVP** | Fixed light theme, no dark mode toggle, optimized contrast ratios |

---

## 🗂️ 2. Directory Structure (Next.js App Router)
```
📦 src/
├── 📁 app/                  # Next.js routes
│   ├── 📁 (shop)/           # Public layout (Header + Footer)
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Landing
│   │   ├── 📁 products/
│   │   │   ├── page.tsx     # Catalog + filters + pagination
│   │   │   └── 📁 [id]/
│   │   │       └── page.tsx # Product detail
│   │   ├── 📁 cart/page.tsx
│   │   ├── 📁 checkout/page.tsx
│   │   ├── 📁 account/page.tsx
│   │   └── 📁 order-success/page.tsx
│   ├── 📁 admin/            # Admin layout + auth guard
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Dashboard
│   │   ├── 📁 products/page.tsx
│   │   └── 📁 orders/page.tsx
│   └── 📁 legal/privacy/page.tsx
├── 📁 components/           # Reusable UI
│   ├── 📁 ui/               # shadcn/base components (Button, Input, Table, Dialog, etc.)
│   ├── 📁 layout/           # Header, Footer, DisclaimerBanner, MobileNav
│   ├── 📁 shop/             # ProductCard, FilterSidebar, Pagination, VariantSelector
│   ├── 📁 cart/             # CartDrawer, CartItem, CartSummary
│   ├── 📁 checkout/         # AddressForm, ShippingSelector, MFSMockModal, OrderReview
│   └── 📁 admin/            # DataTable, StatusBadge, StockAlert, CSVImportExport
├── 📁 lib/                  # Utilities
│   ├── store.ts             # Zustand + localStorage persist
│   ├── db.ts                # localStorage wrapper + seed logic
│   ├── utils.ts             # BDT formatter, date helpers, validation, csv helpers
│   └── routes.ts            # Centralized route constants
├── 📁 types/                # TypeScript interfaces
├── 📁 data/                 # mockData.json, categories.json
└── 📁 styles/               # globals.css, print.css, theme tokens
```

---

## 🎨 3. UI/UX Design System
### Tokens & Theme (Light-Only)
```css
/* globals.css */
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --primary: 221 83% 53%;      /* Brand Blue */
  --primary-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --border: 214.3 31.8% 91.4%;
  --radius: 0.5rem;
}
```

### Core Component Stack
| Component | Implementation |
|-----------|----------------|
| Base UI | `shadcn/ui` (Button, Input, Select, Dialog, Tabs, Table, Badge, Alert, Toast) |
| Forms | `react-hook-form` + `zod` (client-side validation, error states, focus management) |
| Tables | `@tanstack/react-table` (sorting, filtering, column visibility, CSV export) |
| Icons | `lucide-react` |
| Pagination | Custom numbered component: `« First | 1 2 3 4 5 | Last »` |
| CSV I/O | `papaparse` (lightweight ~15kb) for reliable client-side parse/export |

### Layout Patterns
- **Header:** Logo, Search (debounced 300ms), Cart icon (+badge), Account/Admin toggle
- **Catalog:** Collapsible left filter sidebar (mobile: slide drawer), top sort bar, responsive grid (3→2→1 cols), pagination footer
- **Product Detail:** 2-col (gallery left, info right), sticky `Add to Cart` on mobile, variant selector with stock sync
- **Checkout:** Vertical single-column flow, sticky order summary (desktop), inline validation, MFS modal trigger
- **Admin:** Left sidebar nav, top breadcrumbs, data tables with row actions, KPI cards on dashboard

---

## 🧠 4. State Management & Data Flow
### Zustand + `persist` Middleware
- Single or modular stores: `useCartStore`, `useAuthStore`, `useInventoryStore`, `useOrderStore`, `useAdminStore`
- All stores wrapped with `persist({ name: 'ecom_<key>', storage: createJSONStorage(() => localStorage) })`
- Initial mount checks `localStorage` → fallback to `data/mockData.json` seed
- All mutations trigger optimistic UI updates + `localStorage` write + toast confirmation

### Data Flow Rules
1. No `fetch` to external APIs. All reads/writes client-side.
2. Admin CRUD → update Zustand → sync to `localStorage` → re-render tables
3. Checkout → validate → save order → clear cart → redirect
4. Explicit warning toast on all admin edits: `"Saved locally. Clearing browser cache resets demo data."`

---

## 🗃️ 5. `localStorage` Schema & Contracts
```ts
interface Product {
  id: string; name: string; slug: string;
  category: 'fashion' | 'electronics' | 'digital';
  price: number; rating: number; imageUrls: string[];
  variants: { size?: string; color?: string; stock: number; sku: string }[];
  specs: Record<string, string>; shippingDays: { dhaka: number; outside: number };
}
interface CartItem {
  productId: string; variantSku: string; qty: number; price: number;
}
interface Order {
  id: string; date: string; status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  customer: { email: string; phone: string; address: string; city: string; postalCode: string };
  items: CartItem[]; shippingMethod: 'standard' | 'express';
  shippingCost: number; paymentMethod: 'bkash' | 'nagad' | 'rocket';
  total: number; paymentStatus: 'mock_paid' | 'failed';
  txnId?: string; mfsPhone?: string;
}
```
**Keys:** `ecom_cart` • `ecom_orders` • `ecom_inventory` • `ecom_auth` • `ecom_admin_session`

---

## 🛣️ 6. Routing & Navigation
| Route | Access | Key Components |
|-------|--------|----------------|
| `/` | Public | Hero, Categories, Featured Grid |
| `/products` | Public | FilterSidebar, Pagination, ProductGrid |
| `/products/[id]` | Public | Gallery, VariantSelector, AddToCart |
| `/cart` | Public | CartDrawer/CartPage, Summary |
| `/checkout` | Public/Guest | AddressForm, ShippingSelector, MFSTrigger, OrderReview |
| `/order-success` | Public | Confirmation, InvoiceDownload (`window.print()`) |
| `/account` | Auth | OrderHistory, Profile |
| `/admin/*` | Admin Guard | Dashboard, InventoryTable, OrderManager, Settings |
| `/legal/privacy` | Public | Demo Policy Text |

**Auth Guard (Admin):**  
Client-side `middleware.ts` or layout check → If `localStorage.ecom_admin_session !== 'true'`, redirect to `/admin/login`.  
Login accepts hardcoded credentials: `admin@demo.com` / `Demo1234!`. On success, set `ecom_admin_session: true` + redirect.

---

## 💳 7. Checkout & Payment UI Flow
1. **Contact & Address:** Email, phone, full address, city, postal code (Zod validation)
2. **Shipping Method:** Radio → `Standard (৳60, 3-5 days)` / `Express (৳120, 1-2 days)`
3. **Payment Method:** Select `bKash` / `Nagad` / `Rocket` (triggers modal)
4. **MFS Mock Modal:**
   - Dynamically themed based on selection:
     - `bKash`: `#E2136E` accents
     - `Nagad`: `#F6921E` accents
     - `Rocket`: `#8B3090` accents
   - Fields: `MFS Phone Number` (11 digits, starts with 01) + `Transaction ID` (alphanumeric, min 8 chars)
   - Validation → Mock 2s spinner → Success toast → Save `txnId` & `mfsPhone` to order → Close modal
5. **Order Summary:** Items, shipping, total, payment status preview
6. **Place Order:** Final validation → Save order → Clear cart → Redirect `/order-success?id=...`

**Invoice Generation:**  
- `@media print` CSS in `globals.css`/`print.css`
- Hides header, footer, nav, buttons, admin UI
- Shows only: Store logo, Order ID, Date, Customer Info, Item Table, Totals, Payment Method, Mock Txn ID
- Trigger: `window.print()` via dedicated "Download/Print Invoice" button

**Disclaimer Placement:**  
- Footer: `"⚠️ Demo Environment: No real transactions or data storage. All operations are local."`
- Checkout Modal: Same warning above the "Place Order" button for explicit user acknowledgment.

---

## 🛡️ 8. Admin Panel Design
| View | Layout | Key Interactions |
|------|--------|------------------|
| **Dashboard** | 3-4 KPI cards + Recent Orders table | Mock revenue, low-stock count, quick status filters |
| **Inventory** | TanStack table + `Dialog` forms | Add/Edit product, variant management, stock adjust, CSV import/export |
| **Orders** | Filterable table + row actions | Status dropdown (`pending→processing→shipped→delivered/cancelled`), view customer, export CSV, cancel (auto-restocks) |
| **Settings** | Form groups | Flat shipping rates, hardcoded admin pass change, `"Clear All Local Data"` warning button |

**CSV Import/Export:**  
- Export: `papaparse.unparse()` → `Blob` → `URL.createObjectURL` → auto-download
- Import: `FileReader` + `papaparse.parse()` → validate schema → merge/overwrite `localStorage` → toast result

---

## 📱 9. Responsive & Accessibility Guidelines
- **Touch Targets:** Min `44x44px`
- **Keyboard Nav:** Full tab order, visible `:focus-visible` rings, `Enter/Space` activation
- **ARIA:** `role="status"` for cart updates, `aria-live="polite"` for toasts, semantic `<main>`, `<nav>`, `<header>`, `<footer>`
- **Contrast:** WCAG AA (`4.5:1` text, `3:1` UI components) on light background
- **Pagination UX:** `« First | 1 2 3 4 5 ... 12 | Last »` with disabled states for edges, active page highlighted

---

## ⚡ 10. Performance & Optimization
- **Images:** `next/image` with explicit `width`/`height`, `loading="lazy"`, WebP/AVIF
- **Code Splitting:** Dynamic `import()` for `<MFSMockModal>`, `<AdminLayout>`, `<CSVImportExport>`
- **Bundle:** `shadcn/ui` is tree-shakable. Avoid heavy chart libs. Use `papaparse` only on admin routes.
- **State:** Zustand memoization, avoid unnecessary re-renders with `shallow` equality
- **Print CSS:** Isolated `@media print` rules, `@page { margin: 1cm; }`, hide non-essential elements

---

## 🔍 11. Testing & QA Strategy
| Type | Tool | Scope |
|------|------|-------|
| Unit | `vitest` | BDT formatter, Zod schemas, CSV helpers, pagination math |
| Component | `@testing-library/react` | ProductCard, MFSMockModal, DataTable, CartSummary |
| E2E | `playwright` | Full checkout flow, admin CRUD, localStorage persistence, print trigger |
| Linting | `eslint` + `prettier` + `husky` | Pre-commit hooks, strict TS config |
| Manual | QA Checklist | Mobile Safari/Chrome, keyboard nav, MFS color theming, invoice layout, demo disclaimers |

---

## ✅ 12. Development Ready Checklist
- [ ] Initialize Next.js + TS + Tailwind + `shadcn/ui`
- [ ] Configure `globals.css` (light tokens, print styles, BDT formatting)
- [ ] Scaffold Zustand stores + `localStorage` persist + seed logic
- [ ] Build `ProductCard`, `FilterSidebar`, `Pagination` (numbered + First/Last)
- [ ] Implement Cart state + Checkout single-page form + Zod validation
- [ ] Build MFS Mock Modal (dynamic brand colors, phone + txn ID validation)
- [ ] Add `@media print` invoice + `window.print()` trigger
- [ ] Build Admin routes + hardcoded auth guard + DataTables + CSV I/O
- [ ] Add footer + checkout modal disclaimers
- [ ] Run Playwright E2E on checkout & admin flows
- [ ] Deploy to Vercel (`next build` static export compatible)
