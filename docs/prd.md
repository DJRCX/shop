# 📄 Product Requirements Document (PRD)
**Project:** B2C E-Commerce MVP (Frontend-Only Demo)  
**Currency:** Bangladeshi Taka (BDT)  
**Target Market:** Bangladesh (B2C)  
**Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Client-State (`localStorage`/Context)  
**Hosting:** Vercel (Static/Frontend Build)  
**Version:** 1.0 (MVP)  
**Status:** Approved for Development Handoff

---

## 1. 🎯 Objectives & Success Metrics
### Primary Objective
Deliver a fully functional, browse-to-purchase e-commerce MVP with a realistic UI/UX, guest/registered checkout, mock Mobile Financial Service (MFS) payments, and a demo admin panel for inventory & order management.

### Success Metrics
- ✅ **Zero critical bugs** in the checkout & payment flow (no crashes, state desync, or broken transitions)
- ✅ All core user journeys complete without backend dependency
- ✅ Admin can perform inventory & order CRUD operations with local persistence
- ✅ Mobile-responsive, accessible, and deployable on Vercel

---

## 2. 📦 Scope
### ✅ In Scope (MVP)
- Product catalog: Fashion, Digital Products, Electronics
- Search, filters (price, brand, rating, stock), sorting, pagination
- Product detail pages: image gallery, variants (size/color), stock status, shipping estimates, specs table
- Guest checkout + optional email/password registration
- Single-page checkout with shipping validation & order summary
- Mock payment simulation for bKash, Nagad, Rocket
- Client-side invoice generation & download
- Single super-admin panel: inventory management, order management, status tracking, CSV export, low-stock alerts
- Demo privacy policy & cookie banner
- Local state persistence via `localStorage`

### ❌ Out of Scope (Explicitly)
- Loyalty points, multi-language, live chat, return/refund portal
- Infinite scroll, multi-vendor/seller info, real payment gateway APIs
- Backend server, database, server-side rendering for dynamic data
- Real-time sync, user analytics, email/SMS notifications
- Complex tax/shipping calculations (flat/mock rates only)

---

## 3. 👥 User Roles & Permissions
| Role | Capabilities |
|------|--------------|
| **Guest User** | Browse, search, filter, view products, add to cart, checkout without account |
| **Registered Customer** | All guest features + save address, view order history, manage account (email/password) |
| **Super Admin** | Full access to admin dashboard: manage products, variants, stock, orders, statuses, export/import, view mock payments |

> ⚠️ *Note: Since this is frontend-only, authentication & admin access will be simulated via client-side routes + basic localStorage checks. No role-based server enforcement.*

---

## 4. 🧭 Core User Flows
### 4.1 Browsing & Discovery
1. Landing page → Featured categories (Fashion, Digital, Electronics)
2. Category/All Products view → Pagination, filters (price range, brand, rating, in-stock), sort (newest, price low/high, rating)
3. Search bar with debounce → Results page with same filters/pagination

### 4.2 Product Detail
- Image gallery (thumbnails + zoom)
- Variant selector (size/color) → updates price & stock dynamically
- Stock status indicator (In Stock / Low Stock / Out of Stock)
- Shipping estimate (e.g., "Dhaka: 1-2 days, Outside: 3-5 days")
- Specs table (category-specific mock data)
- Add to Cart / Buy Now

### 4.3 Checkout (Single-Page)
1. **Cart Review** (editable quantities, remove, subtotal)
2. **Contact & Address** (email/phone, shipping address, validation)
3. **Shipping Method** (flat rates: Standard ৳60, Express ৳120)
4. **Payment Method** (bKash / Nagad / Rocket)
5. **Order Summary** (items, shipping, total, promo placeholder if needed)
6. **Place Order** → Validates all fields → Triggers mock payment flow

### 4.4 Payment Simulation
- User selects MFS → Mock UI appears (enter mock number & PIN → Confirm)
- Simulated 2-3s processing → Success/Failure state
- On success: Order saved to `localStorage`, redirect to `/order-success`
- Invoice PDF/mock generated client-side → Download button

### 4.5 Post-Purchase
- Success page with Order ID, status (`Processing`), invoice download
- Registered users can view order history in `/account`
- Admin sees new order immediately in dashboard

---

## 5. 🛡️ Admin Panel (Demo)
| Module | Features |
|--------|----------|
| **Dashboard** | Total orders, revenue (mock), low-stock alerts, recent activity |
| **Inventory** | Add/Edit/Delete products, manage variants & stock, bulk import/export (CSV UI only), category management, low-stock thresholds |
| **Orders** | View all orders, filter by status, update status (`Pending → Processing → Shipped → Delivered/Cancelled`), manually adjust stock on cancellation, export orders to CSV, view mock payment status |
| **Settings** | Store name, flat shipping rates, mock MFS toggle, clear local data button |

> 💡 *All admin changes persist in `localStorage`. Warning banner: "Demo Environment: Data resets on cache clear."*

---

## 6. 🏗️ Technical Architecture
### Stack & Tools
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + `shadcn/ui` or `Radix UI` (lean, accessible)
- **State Management:** Zustand or React Context + `localStorage` sync
- **Routing:** `/`, `/products`, `/products/[id]`, `/cart`, `/checkout`, `/account`, `/admin/*`, `/order-success`, `/legal/privacy`
- **PDF/Invoice:** `@react-pdf/renderer` or client-side `window.print()` fallback
- **Data Validation:** `zod` + `react-hook-form`
- **Mock Data:** JSON seed files + faker.js for realistic BD product names, prices (BDT), brands

### Data Persistence Strategy (No Backend/DB)
```json
// localStorage Keys
- "ecom_user"       → { email, passwordHash, address }
- "ecom_cart"       → [{ productId, variant, qty, price }]
- "ecom_orders"     → [{ orderId, status, items, total, paymentMethod, date }]
- "ecom_inventory"  → [{ id, name, category, variants, stock, price }]
- "ecom_admin"      → { isAuthenticated: boolean }
```
- Auto-sync state changes to `localStorage`
- Initial seed loads if empty
- Clearable via admin settings or browser dev tools

---

## 7. 🔐 Security & Compliance (Demo Baseline)
- Input validation on all forms (address, email, phone, PIN)
- Passwords hashed locally (e.g., `bcryptjs` or simple mock hash for demo)
- No real PII transmitted or stored server-side
- Demo cookie consent banner + mock privacy policy page
- Clear UI disclaimer: `"This is a frontend demo. No real transactions occur."`
- Standard MVP rate limiting on mock auth (client-side lockout after 5 failed attempts)

---

## 8. 📅 Development Phases
| Phase | Deliverables |
|-------|--------------|
| **1. Setup & Seed** | Next.js project, TS config, Tailwind, folder structure, mock data generator, localStorage sync utility |
| **2. Catalog & Product Pages** | Grid, pagination, search/filters, product detail, variant logic, stock display |
| **3. Cart & Auth** | Cart state, guest/registered flow, email/password mock auth, protected `/account` |
| **4. Checkout & Payment** | Single-page form, validation, MFS mock UI, order creation, invoice generation |
| **5. Admin Panel** | Dashboard, inventory CRUD, order management, CSV export, low-stock alerts |
| **6. Polish & Deploy** | Responsive fixes, error boundaries, accessibility checks, Vercel deployment, testing |

---

## 9. ⚠️ Assumptions & Constraints
1. **No Backend/DB:** All data lives client-side. Real-world scaling, sync, or multi-device support is out of scope.
2. **Payment Simulation:** bKash/Nagad/Rocket are UI/UX mocks only. Real integration requires merchant API, backend, & compliance.
3. **State Limits:** `localStorage` caps at ~5-10MB. Large CSV imports or heavy order history may require pagination/cleanup.
4. **Deployment:** Vercel will host the frontend build. No serverless functions or edge APIs will be used.
5. **Demo Data:** All products, prices, and orders are realistic mock data for Bangladesh (BDT formatting: `৳1,250`).
