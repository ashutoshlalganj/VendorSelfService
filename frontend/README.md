# VertexLink Vendor Cloud

Frontend-only **AI-native enterprise vendor lifecycle** demo: onboarding, verification, risk, contracts, RFx, spend, compliance, procurement shell, **vendor portal**, and **public assistant** flows — all powered by mock data, Zustand, and simulated APIs.

## Stack

- Next.js 16 (App Router), React 19, TypeScript  
- Tailwind CSS v4, shadcn-style Radix primitives  
- Zustand (auth, theme, locale, data, notifications), React Hook Form + Zod  
- TanStack Table, Recharts, Sonner, Lucide  

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — root redirects to `/login`.

## Demo auth

| Role        | Email               | Password |
|------------|---------------------|----------|
| Super Admin | `super@acme.com`    | `demo`   |
| Client Admin | `admin@acme.com`  | `demo`   |
| Vendor User | `vendor@northwind.com` | `demo` |
| Viewer     | `viewer@acme.com`   | `demo`   |

After password login, complete **OTP** with any code (4+ digits), or use **role quick-login** buttons on the sign-in page (skips OTP).

## Highlights

- **RBAC**: `src/config/roles.ts`, `src/config/permissions.ts`, `PermissionGate`, `ProtectedRoute`, `/access-denied`  
- **Theme**: light / dark / system, persisted (`src/stores/theme-store.ts`)  
- **i18n + RTL**: English / Arabic, persisted (`src/stores/locale-store.ts`, `src/i18n/messages.ts`)  
- **Enterprise shell**: sidebar, notifications, co-pilot drawer, role switcher (`src/layouts/enterprise-shell.tsx`)  
- **Governance & ops**: `/master-data/*`, `/performance`, `/catalog`, `/operations`, `/notifications`  
- **Vendor lifecycle**: `/vendors`, `/vendors/[id]`, `/vendors/[id]/edit`, `/onboarding`, `/verification`, `/verification/[id]`, `/risk`, `/compliance`  
- **Commercial**: `/contracts`, `/contracts/[id]` (activity tab), `/rfx`, `/spend`  
- **Vendor portal**: `/vendor/*` with separate shell (`src/layouts/vendor-shell.tsx`) — dashboard, RFx, bids, PO/ASN/invoices (submit tab), payments, disputes, surveys, communications, etc.  
- **Public**: `/public/onboard`, `/public/apply`, `/public/rfx-status`, `/public/invoice-status`  
- **AI UX primitives**: `src/modules/ai/*` (summary cards, risk strip, insight lists) wired into dashboards, vendor 360, compliance, verification detail  

### Route map (from `next build`)

Auth & shell: `/login`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/otp`, `/auth/mfa`, `/auth/session-expired`, `/dashboard`, `/settings`, `/profile`, `/platform`, `/access-denied`  

Procurement: `/vendors`, `/vendors/[id]`, `/vendors/[id]/edit`, `/onboarding`, `/onboarding/new`, `/verification`, `/verification/[id]`, `/risk`, `/compliance`, `/contracts`, `/contracts/[id]`, `/contracts/templates`, `/contracts/clauses`, `/rfx`, `/rfx/new`, `/rfx/[id]`, `/spend`, `/master-data`, `/master-data/taxonomies`, `/master-data/compliance-documents`, `/master-data/risk-models`, `/master-data/esg-templates`, `/master-data/industry-templates`, `/performance`, `/catalog`, `/operations`, `/notifications`  

Vendor portal: `/vendor/dashboard`, `/vendor/profile`, `/vendor/compliance`, `/vendor/rfx`, `/vendor/bids`, `/vendor/po`, `/vendor/asn`, `/vendor/invoices`, `/vendor/payments`, `/vendor/disputes`, `/vendor/surveys`, `/vendor/communications`, `/vendor/announcements`, `/vendor/catalog`, `/vendor/training`, `/vendor/support`  

Public: `/public/onboard`, `/public/apply`, `/public/rfx-status`, `/public/invoice-status`

## Quality

```bash
npm run build
npm run lint
```

## Note on Turbopack / lockfiles

If Next warns about multiple `package-lock.json` files on your machine, keep this project self-contained or set `turbopack.root` (already set in `next.config.ts`).
