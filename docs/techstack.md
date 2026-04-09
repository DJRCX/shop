# 🛠️ `techstack.md` — Technical Architecture & Stack Definition

> **Project:** B2C E-Commerce MVP (Frontend-Only)  
> **Version:** 1.0 (Final Locked)  
> **Last Updated:** 2024-05-23  
> **Constraint:** No Backend, No Database, Client-Side Persistence Only  
> **Language:** English (UI), BDT (Currency & Payment)

---

## 1. 🏗️ Core Framework & Language
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Framework** | **Next.js** | 14+ (App Router) | Industry standard, Vercel native, static export compatible. |
| **Language** | **TypeScript** | 5.3+ | Type safety for complex state (orders, inventory), better DX. |
| **Runtime** | **React** | 18.3+ | Component model, hooks ecosystem. |
| **Build Tool** | **Turbopack** | Latest | Faster dev server startup (default in Next.js 14+). |
| **Browser Target** | **Evergreen Only** | Latest | Chrome, Firefox, Edge, Safari (allows modern CSS/JS features). |

**Configuration Notes:**
- `next.config.ts`: Standard config. No need for legacy transpilation.
- **Hydration Safety:** All `localStorage` access wrapped in `useEffect` to prevent mismatches.
- **Metadata:** Static/Global metadata only (`app/layout.tsx`) to save development time.

---

## 2. 🎨 UI Library & Styling
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **CSS Framework** | **Tailwind CSS** | 3.4+ | Utility-first, low bundle size, easy theming. |
| **Component Lib** | **shadcn/ui** | Latest | Copy-paste components. Fully customizable, accessible, Radix UI based. |
| **Icons** | **lucide-react** | Latest | Consistent stroke, tree-shakable. |
| **Fonts** | **Inter** | Google Fonts | Clean, modern, English-only UI. |
| **Color Mode** | **Light Only** | N/A | Reduced complexity. No `next-themes` needed. |
| **Images** | **Hybrid** | N/A | Local `public/images` for key assets (logo, heroes), Placeholder services for product grids. |

**Theme Configuration:**
- Extended `tailwind.config.ts` with brand colors for MFS modals (bKash Pink, Nagad Orange, Rocket Purple).
- Custom `print.css` layer for invoice generation.

---

## 3. 🧠 State Management & Persistence
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Global State** | **Zustand** | 4.5+ | Minimal boilerplate, no provider wrapper, excellent TS inference. |
| **Persistence** | **zustand/middleware** | Built-in | `persist` middleware with `createJSONStorage` handles `localStorage`. |
| **ID Generation** | **crypto.randomUUID()** | Native | Zero-dependency UUIDs for Orders, Products, Cart Items. |

**Store Structure:**
- `useCartStore`: Cart items, totals.
- `useProductStore`: Inventory catalog (seeded from JSON).
- `useOrderStore`: Order history, status tracking.
- `useAuthStore`: User session, Admin session flags.

---

## 4. 📝 Forms & Validation
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Form Engine** | **react-hook-form** | 7.50+ | Performance (minimal re-renders). |
| **Validation** | **Zod** | 3.22+ | Schema validation, shared types. |
| **Input Masks** | **Custom Logic** | N/A | Regex for BD Phone (`01[3-9]\d{8}`) and Transaction IDs. |

**Validation Rules:**
- **Phone:** Bangladesh Mobile Format.
- **Transaction ID:** Alphanumeric (8-20 chars).
- **Email:** Standard RFC 5322.
- **Price:** Positive numbers, 2 decimal places.

---

## 5. 🗄️ Data Handling & Utilities
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **CSV Parse/Unparse** | **papaparse** | 5.4+ | Robust client-side CSV handling for Admin Import/Export. |
| **Date Formatting** | **date-fns** | 3.6+ | Lightweight, English locale (`en-US`). |
| **Currency Formatting** | **Intl.NumberFormat** | Native | `en-BD` locale for `৳` symbol formatting. |
| **Mock Data** | **JSON Files** | N/A | Static seeds in `/data` folder. |
| **Image Optimization** | **next/image** | Built-in | Lazy loading, modern formats, layout shift prevention. |

---

## 6. 🛡️ Security & Error Handling
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Auth Logic** | **Client-Side Check** | Custom | Checks `localStorage` flag. Demo only. |
| **Password** | **Hardcoded** | N/A | Admin: `admin@demo.com` / `Demo1234!`. |
| **Error Boundaries** | **Next.js `error.tsx`** | Built-in | Client-side UI message on crash (no external tracking). |
| **Admin Reset** | **Confirmation Dialog** | Custom | Requires typing "RESET" to wipe `localStorage`. |
| **Input Sanitization** | **React Default** | Built-in | Escapes content to prevent XSS. |

---

## 7. 🧪 Testing & Quality Assurance
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Unit Testing** | **Vitest** | 1.6+ | Fast, Vite-based, compatible with Next.js utils. |
| **E2E Testing** | **Playwright** | 1.44+ | Reliable browser automation for checkout flows. |
| **Linting** | **ESLint** | 8.57+ | Next.js recommended config. |
| **Formatting** | **Prettier** | 3.2+ | Consistent code style. |
| **Commits** | **Manual** | N/A | User managed (no Husky commit message enforcement). |

---

## 8. 🚀 Deployment & DevOps
| Component | Technology | Version | Rationale |
|-----------|------------|---------|-----------|
| **Hosting** | **Vercel** | Latest | Zero-config deployment for Next.js. |
| **CI/CD** | **Vercel Git** | N/A | Auto-deploy on push to `main`. |
| **Environment** | **.env.local** | N/A | Placeholder for future keys. |
| **Analytics** | **None** | N/A | Keep lean for MVP. |

---

## 9. 📂 Project Structure (Type-Based)
```
📦 src/
├── 📁 app/                  # Next.js routes (Global metadata here)
│   ├── 📁 (shop)/           # Public layout
│   ├── 📁 admin/            # Admin layout
│   ├── layout.tsx           # Root layout (Inter font, providers)
│   ├── error.tsx            # Global Error Boundary
│   └── global.css           # Tailwind + Print styles
├── 📁 components/           # Reusable UI
│   ├── 📁 ui/               # shadcn components
│   ├── 📁 layout/           # Header, Footer, Nav
│   ├── 📁 shop/             # ProductCard, Filters, etc.
│   ├── 📁 cart/             # Cart items, Summary
│   ├── 📁 checkout/         # Forms, MFS Modal
│   └── 📁 admin/            # Tables, Dashboards
├── 📁 lib/                  # Utilities
│   ├── store.ts             # Zustand stores
│   ├── utils.ts             # Formatters, helpers
│   └── validations.ts       # Zod schemas
├── 📁 types/                # TypeScript interfaces
├── 📁 data/                 # mockData.json, seeds
└── 📁 public/               # Static assets (images, logo)