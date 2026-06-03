# VertexLink Vendor Cloud - Feature Development Guide

> **Purpose**: This guide provides a complete roadmap for understanding and implementing new features in the VertexLink Vendor Cloud platform. Use this when adding any new functionality—whether UI components, data models, permissions, or modules.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Structure](#architecture--structure)
3. [Core Concepts](#core-concepts)
4. [Role-Based Access Control (RBAC)](#role-based-access-control-rbac)
5. [Key Technologies & Patterns](#key-technologies--patterns)
6. [State Management with Zustand](#state-management-with-zustand)
7. [Data Management](#data-management)
8. [UI Components & Styling](#ui-components--styling)
9. [Forms & Validation](#forms--validation)
10. [Routing & Navigation](#routing--navigation)
11. [Modules & Features](#modules--features)
12. [Internationalization (i18n)](#internationalization-i18n)
13. [AI Features](#ai-features)
14. [Step-by-Step Feature Implementation](#step-by-step-feature-implementation)
15. [Common Patterns & Best Practices](#common-patterns--best-practices)
16. [Demo Credentials & Testing](#demo-credentials--testing)

---

## Project Overview

**VertexLink Vendor Cloud** is an AI-native enterprise vendor lifecycle management platform built with:
- **Next.js 16** (App Router) + **React 19**
- **TypeScript** for type safety
- **Mock data** + **Zustand** for state management
- **Tailwind CSS v4** + **Radix UI** primitives
- **Multi-tenant**, **Multi-role** architecture with fine-grained RBAC

### Key Capabilities

| Domain | Features |
|--------|----------|
| **Vendor Lifecycle** | Onboarding, Verification, Risk Assessment, Compliance, Offboarding |
| **Commercial** | Contracts, RFx, Spend Analytics, Performance Tracking |
| **Governance** | Master Data, Catalog, Operations, Compliance |
| **Vendor Portal** | Self-service Invoices, RFx Participation, Compliance Documents |
| **Enterprise** | AI-powered dashboards, Copilot, Role-based Shells |
| **Public** | Public onboarding, RFx status, Invoice status |

### Demo Roles

| Role | Email | Use Case |
|------|-------|----------|
| **Super Admin** | `super@acme.com` | Global platform control, multi-tenant ops |
| **Platform Admin** | `platform@acme.com` | Infrastructure, security, billing |
| **Client Admin** | `admin@acme.com` | Tenant-wide procurement & vendor mgmt |
| **Procurement Admin** | `procurement@acme.com` | Vendor sourcing, RFx, contracts |
| **Finance Admin** | `finance@acme.com` | Spend analytics, billing, revenue |
| **Security Admin** | `security@acme.com` | Security governance, audit, compliance |
| **Support Agent** | `support@acme.com` | Incident response, case operations |
| **Vendor User** | `vendor@northwind.com` | Supplier portal access |
| **Viewer** | `viewer@acme.com` | Read-only analytics & reports |

**Password**: `demo` (any role), or use quick-login buttons on sign-in page (skips OTP).

---

## Architecture & Structure

### High-Level Structure

```
src/
├── app/                    # Next.js pages & layouts (App Router)
│   ├── (enterprise)/       # Authenticated enterprise routes
│   ├── (public)/           # Public routes (onboarding, RFx status, etc.)
│   ├── auth/               # Authentication flows
│   ├── login/              # Login page with role quick-login
│   └── signup/             # Sign-up page
├── components/             # Reusable React components
│   ├── ui/                 # shadcn/Radix UI primitives
│   ├── enterprise/         # Enterprise-specific (theme toggle, command palette)
│   ├── auth/               # Auth shells & guards
│   └── providers/          # App providers, query providers
├── config/                 # Configuration & constants
│   ├── roles.ts            # Role definitions & permissions matrix
│   ├── permissions.ts      # Permission labels
│   ├── navigation.ts       # Role-based navigation trees
│   ├── role-home.ts        # Home routes per role
│   └── role-themes.ts      # Theme per role
├── constants/              # App-wide constants
│   └── storage-keys.ts     # Zustand persist keys
├── data/                   # Mock data & seed data
│   ├── vendors.ts          # Vendor seed data
│   ├── verification.ts     # Verification cases
│   ├── contracts.ts        # Contract templates & data
│   ├── rfx.ts              # RFx data
│   ├── enterprise-seed.ts  # Platform-wide seed data
│   └── ...
├── features/               # Feature-specific components & logic
│   ├── auth/               # Auth forms & flows
│   └── data-table.tsx      # Data table feature
├── hooks/                  # Custom React hooks
│   └── use-translation.ts  # i18n hook
├── i18n/                   # Internationalization
│   └── messages.ts         # Multi-language messages (EN/AR)
├── layouts/                # Layout shells
│   ├── enterprise-shell.tsx    # Main authenticated shell (sidebar, notifications, copilot)
│   └── vendor-shell.tsx        # Vendor portal shell
├── lib/                    # Utility functions
│   ├── rbac.ts             # Role-based access control helpers
│   ├── nav-filter.ts       # Navigation filtering by permission
│   ├── utils.ts            # General utilities (cn, formatCurrency, formatDate)
│   └── export-csv.ts       # CSV export utility
├── modules/                # Feature modules (complex feature groups)
│   ├── ai/                 # AI primitives (summary cards, copilot)
│   ├── dashboard/          # Role-specific dashboards
│   ├── procurement/        # Vendor lifecycle & procurement
│   ├── onboarding/         # Onboarding flows
│   └── ...
├── services/               # Service/API layer
│   └── mock-delay.ts       # Mock API delay simulation
├── stores/                 # Zustand stores
│   ├── auth-store.ts       # Authentication & user state
│   ├── app-data-store.ts   # Application data (vendors, etc.)
│   ├── theme-store.ts      # Theme (light/dark/system)
│   ├── locale-store.ts     # Language & RTL settings
│   └── notification-store.ts # Toast notifications
└── types/                  # TypeScript type definitions
    └── index.ts            # All shared types
```

### Directory Patterns

- **`src/app/`**: Next.js App Router pages → auto-routes based on file structure
- **`src/components/`**: Reusable, isolated React components
- **`src/modules/`**: Large feature groups (vendor list, dashboards, onboarding)
- **`src/config/`**: Centralized configuration (roles, permissions, navigation)
- **`src/stores/`**: Zustand state stores (auth, data, theme, locale)
- **`src/types/`**: Shared TypeScript interfaces (User, Vendor, Contract, etc.)

---

## Core Concepts

### 1. **Multi-Tenant Architecture**

Every user belongs to a **tenant** (organization):

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: RoleId;
  avatarId?: string;
  tenantId: string;        // Org/tenant ID
  tenantName: string;      // Org name
}
```

Features should consider:
- Tenant isolation in data queries
- Tenant-scoped navigation
- Tenant branding/configuration

### 2. **Role-Based Access Control (RBAC)**

Every route, component, and action is protected by **permissions**:

```typescript
// User has a role (e.g., "client_admin")
// Role maps to permissions (e.g., ["vendors.view", "vendors.edit"])
// Permissions guard routes, buttons, and data visibility
```

### 3. **Two Portal Shells**

| Shell | Routes | Users |
|-------|--------|-------|
| **Enterprise Shell** | `/(enterprise)/*` | Admins, procurement staff, viewers |
| **Vendor Shell** | `/vendor/*` | Vendor users (suppliers) |

Each shell has its own:
- Navigation sidebar
- Layouts & styling
- Theme/branding
- Available modules

---

## Role-Based Access Control (RBAC)

### How RBAC Works

1. **User has a Role** (e.g., `client_admin`)
2. **Role has Permissions** (defined in [roles.ts](src/config/roles.ts#L30))
3. **Features check Permissions** using `PermissionGate`, `can()`, or `useAuthStore()`

### Role Hierarchy

```
super_admin  ──────────► Full platform access
platform_admin ────────► Infrastructure, security, billing
client_admin ──────────► Tenant-wide vendor & procurement mgmt
procurement_admin ─────► Vendor sourcing, contracts, RFx
finance_admin ─────────► Spend analytics, billing
security_admin ────────► Security, audit, compliance
support_agent ─────────► Case operations, support
viewer ────────────────► Read-only analytics
vendor_user ───────────► Supplier portal only
```

### Available Permissions

```typescript
// Vendor & Procurement
"vendors.view"           // View vendor directory
"vendors.create"         // Create new vendors
"vendors.edit"           // Edit vendor profiles
"vendors.delete"         // Delete vendors
"vendors.export"         // Export vendor data

// Onboarding & Verification
"onboarding.manage"      // Manage onboarding workflows
"verification.view"      // View verification queue
"verification.review"    // Review & approve verifications

// Risk & Compliance
"risk.view"              // View risk analytics
"risk.simulate"          // Run risk simulations
"compliance.view"        // View compliance & ESG

// Commercial
"contracts.view"         // View contracts
"contracts.edit"         // Edit & manage contracts
"contracts.export"       // Export contract data
"rfx.manage"             // Create & manage RFx
"spend.view"             // View spend analytics
"spend.export"           // Export spend reports

// Platform & Configuration
"platform.view"          // Platform analytics & health
"tenants.manage"         // Create/manage tenants
"settings.manage"        // Manage organization settings

// Vendor Portal
"vendor_portal.access"   // Access vendor portal
"vendor_portal.invoices" // Submit & manage invoices
"vendor_portal.rfx"      // Participate in RFx

// Master Data & Operations
"master_data.view"       // View master data
"master_data.edit"       // Edit master data
"performance.view"       // View vendor performance
"catalog.view"           // View catalogs
"catalog.edit"           // Manage catalogs
"operations.view"        // View operations
"notifications.view"     // View notification center
```

### Protecting Features

#### Option 1: `PermissionGate` Component (React)

```typescript
import { PermissionGate } from "@/components/PermissionGate";

export function MyFeature() {
  return (
    <>
      <PermissionGate permission="vendors.edit">
        <button>Edit Vendor</button>
      </PermissionGate>
      
      <PermissionGate
        permission="vendors.delete"
        fallback={<span>Access denied</span>}
      >
        <button>Delete Vendor</button>
      </PermissionGate>
    </>
  );
}
```

#### Option 2: `can()` Function (Util)

```typescript
import { can, canAny, canAll } from "@/lib/rbac";
import { useAuthStore } from "@/stores/auth-store";

export function MyComponent() {
  const role = useAuthStore((s) => s.user?.role ?? null);
  
  if (!can(role, "vendors.edit")) {
    return <div>Access denied</div>;
  }
  
  if (canAny(role, ["contracts.view", "contracts.edit"])) {
    // User can view OR edit contracts
  }
  
  if (canAll(role, ["vendors.view", "vendors.create"])) {
    // User can view AND create vendors
  }
  
  return <div>...</div>;
}
```

#### Option 3: Route Protection (`ProtectedRoute`)

```typescript
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute permission="vendors.view">
      {children}
    </ProtectedRoute>
  );
}
```

#### Option 4: Access Denied Page

Redirect to `/access-denied` when permission fails:

```typescript
import { redirect } from "next/navigation";
import { can } from "@/lib/rbac";
import { useAuthStore } from "@/stores/auth-store";

export default function VendorsPage() {
  const role = useAuthStore((s) => s.user?.role ?? null);
  
  if (!can(role, "vendors.view")) {
    redirect("/access-denied");
  }
  
  return <VendorList />;
}
```

### Adding New Permissions

1. **Add to Type** → [src/types/index.ts](src/types/index.ts)

   ```typescript
   export type Permission = 
     | "vendors.view"
     | "vendors.create"
     | "my_new_feature.view"      // ← Add here
     | "my_new_feature.edit";
   ```

2. **Add Label** → [src/config/permissions.ts](src/config/permissions.ts)

   ```typescript
   export const PERMISSION_LABELS: Record<Permission, string> = {
     "my_new_feature.view": "View my new feature",
     "my_new_feature.edit": "Edit my new feature",
   };
   ```

3. **Add to Role Permissions** → [src/config/roles.ts](src/config/roles.ts)

   ```typescript
   export const ROLE_PERMISSIONS: Record<RoleId, Permission[]> = {
     client_admin: [
       // ... existing permissions
       "my_new_feature.view",
       "my_new_feature.edit",
     ],
   };
   ```

---

## Key Technologies & Patterns

### Next.js 16 App Router

- **File-based routing**: `src/app/vendors/page.tsx` → `/vendors`
- **Layouts**: `layout.tsx` wraps child routes
- **Dynamic routes**: `[id]` creates dynamic segments
- **Groups**: `(enterprise)` groups routes without affecting URL

### React 19 & TypeScript

- **Strict type safety** throughout
- **Suspense** for data loading (not used yet but available)
- **Server Components** by default (`"use client"` opt-in)

### Key Patterns

| Pattern | Purpose | Location |
|---------|---------|----------|
| **Zustand Stores** | Global state (auth, data, theme) | `src/stores/` |
| **React Hook Form** | Form state & validation | Used in login, onboarding |
| **Zod** | Runtime schema validation | Used with React Hook Form |
| **TanStack Table** | Data table with sorting, filtering | Used in vendor list |
| **Recharts** | Charts & visualizations | Used in dashboards |
| **Sonner** | Toast notifications | Global toast provider |
| **Tailwind + CVA** | Styling & component variants | All components |
| **Radix UI** | Unstyled, accessible primitives | All UI components |
| **Framer Motion** | Animations | Not heavily used yet |

---

## State Management with Zustand

Zustand stores are used for **global state** that persists or is shared across routes.

### Stores Structure

#### 1. `auth-store.ts` - Authentication State

```typescript
interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

// Usage:
const user = useAuthStore((s) => s.user);
const logout = useAuthStore((s) => s.logout);
```

#### 2. `app-data-store.ts` - Application Data

```typescript
interface AppDataState {
  vendors: Vendor[];
  verification: VerificationCase[];
  removeVendor: (id: string) => void;
  updateVendor: (id: string, patch: Partial<Vendor>) => void;
  updateVendorStatus: (id: string, status: VendorStatus) => void;
}

// Usage:
const vendors = useAppDataStore((s) => s.vendors);
const updateVendor = useAppDataStore((s) => s.updateVendor);
```

#### 3. `theme-store.ts` - Theme State

```typescript
interface ThemeState {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
}

// Persisted to localStorage via Zustand middleware
```

#### 4. `locale-store.ts` - Language & RTL

```typescript
interface LocaleState {
  locale: "en" | "ar";
  setLocale: (locale: "en" | "ar") => void;
}

// Persisted to localStorage
```

#### 5. `notification-store.ts` - Toast Notifications

```typescript
interface NotificationState {
  notify: (message: string, type?: "success" | "error" | "info") => void;
}

// Uses Sonner toast underneath
```

### Creating a New Store

```typescript
// src/stores/my-feature-store.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { STORAGE } from "@/constants/storage-keys";

interface MyFeatureState {
  items: string[];
  addItem: (item: string) => void;
  removeItem: (id: string) => void;
}

export const useMyFeatureStore = create<MyFeatureState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((s) => ({ items: [...s.items, item] })),
      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i !== id) })),
    }),
    {
      name: STORAGE.MY_FEATURE, // Key in localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Usage:
const items = useMyFeatureStore((s) => s.items);
const addItem = useMyFeatureStore((s) => s.addItem);
```

---

## Data Management

### Mock Data Structure

All data is **mock/seed data** stored in `src/data/`:

```typescript
// src/data/vendors.ts
export const seedVendors: Vendor[] = [
  {
    id: "v-001",
    name: "Northwind Logistics",
    country: "DE",
    status: "active",
    riskScore: 28,
    spendYtd: 4_200_000,
    // ... more fields
  },
  // ... more vendors
];

// Used in: src/stores/app-data-store.ts
export const useAppDataStore = create<AppDataState>((set) => ({
  vendors: structuredClone(seedVendors), // Clone seed data
  // ...
}));
```

### Core Data Types

#### User

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: RoleId;
  avatarUrl?: string;
  tenantId: string;
  tenantName: string;
}
```

#### Vendor

```typescript
interface Vendor {
  id: string;
  name: string;
  legalName: string;
  country: string;
  category: string;
  status: "draft" | "onboarding" | "verification" | "active" | "suspended" | "offboarded";
  riskScore: number;           // 0-100
  spendYtd: number;            // Year-to-date spend
  contracts: number;           // Count
  lastActivity: string;        // ISO date
  segment: "strategic" | "preferred" | "standard" | "watchlist";
  taxId: string;
}
```

#### Contract

```typescript
interface Contract {
  id: string;
  vendorId: string;
  title: string;
  value: number;
  startDate: string;           // ISO date
  endDate: string;
  status: "draft" | "active" | "expired" | "terminated";
  // ... more fields
}
```

#### RFx (Request for Quote/Proposal)

```typescript
interface RFx {
  id: string;
  title: string;
  description: string;
  status: "draft" | "open" | "evaluation" | "awarded" | "closed";
  createdAt: string;
  closingDate: string;
  // ... more fields
}
```

### Adding New Data

1. **Create seed data** in `src/data/my-feature.ts`:

   ```typescript
   export interface MyData {
     id: string;
     name: string;
     // ... fields
   }
   
   export const seedMyData: MyData[] = [
     { id: "m-001", name: "Item 1" },
     // ...
   ];
   ```

2. **Add to store** in `src/stores/app-data-store.ts`:

   ```typescript
   interface AppDataState {
     vendors: Vendor[];
     verification: VerificationCase[];
     myData: MyData[];  // ← Add
     updateMyData: (id: string, patch: Partial<MyData>) => void;
   }
   
   export const useAppDataStore = create<AppDataState>((set) => ({
     vendors: structuredClone(seedVendors),
     verification: structuredClone(seedVerification),
     myData: structuredClone(seedMyData),  // ← Add
     updateMyData: (id, patch) =>
       set((s) => ({
         myData: s.myData.map((m) => (m.id === id ? { ...m, ...patch } : m)),
       })),
   }));
   ```

3. **Use in components**:

   ```typescript
   const myData = useAppDataStore((s) => s.myData);
   ```

---

## UI Components & Styling

### Component Library

All UI components use **Radix UI** primitives + **Tailwind CSS v4**:

```
src/components/ui/
├── button.tsx              # <Button variant="primary" />
├── card.tsx                # <Card><CardHeader /><CardContent /></Card>
├── dialog.tsx              # <Dialog><DialogContent /></Dialog>
├── input.tsx               # <Input type="email" />
├── select.tsx              # <Select><SelectContent /></Select>
├── badge.tsx               # <Badge variant="success" />
├── avatar.tsx              # <Avatar><AvatarImage /><AvatarFallback /></Avatar>
├── dropdown-menu.tsx       # <DropdownMenu><DropdownMenuContent /></DropdownMenu>
├── tabs.tsx                # <Tabs><TabsList /><TabsContent /></Tabs>
├── scroll-area.tsx         # Scrollable container
├── separator.tsx           # Horizontal divider
├── progress.tsx            # Progress bar
├── checkbox.tsx            # Checkbox input
├── switch.tsx              # Toggle switch
├── tooltip.tsx             # Tooltip wrapper
├── popover.tsx             # Popover menu
├── accordion.tsx           # Accordion/collapsible
└── ... (more components)
```

### Using Components

```typescript
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Feature</CardTitle>
      </CardHeader>
      <CardContent>
        <Badge variant="success">Active</Badge>
        <Button onClick={() => console.log("clicked")}>
          Click Me
        </Button>
      </CardContent>
    </Card>
  );
}
```

### Styling with Tailwind + CVA

Use **Class Variance Authority (CVA)** for component variants:

```typescript
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
        ghost: "hover:bg-gray-100",
      },
      size: {
        sm: "px-2 py-1 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export function Button({
  variant,
  size,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonVariants;
}) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
```

### Color System

| Intent | Colors |
|--------|--------|
| **Primary** | Blue (`bg-blue-600`, `text-blue-600`) |
| **Success** | Green (`bg-green-600`, `text-green-600`) |
| **Warning** | Amber (`bg-amber-600`, `text-amber-600`) |
| **Error** | Red (`bg-red-600`, `text-red-600`) |
| **Info** | Cyan (`bg-cyan-600`, `text-cyan-600`) |
| **Neutral** | Gray (`bg-gray-100` to `bg-gray-900`) |

---

## Forms & Validation

### Form Stack

- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **shadcn UI components** - Controlled inputs

### Example Form

```typescript
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// Define schema
const vendorSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  country: z.string().min(2, "Country required"),
});

type VendorFormData = z.infer<typeof vendorSchema>;

export function VendorForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VendorFormData>({
    resolver: zodResolver(vendorSchema),
  });

  async function onSubmit(data: VendorFormData) {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log("Form data:", data);
      toast.success("Vendor created successfully!");
    } catch (error) {
      toast.error("Failed to create vendor");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          placeholder="Vendor Name"
          {...register("name")}
        />
        {errors.name && (
          <span className="text-red-600 text-sm">{errors.name.message}</span>
        )}
      </div>
      
      <div>
        <Input
          type="email"
          placeholder="Email"
          {...register("email")}
        />
        {errors.email && (
          <span className="text-red-600 text-sm">{errors.email.message}</span>
        )}
      </div>
      
      <div>
        <Input
          placeholder="Country"
          {...register("country")}
        />
        {errors.country && (
          <span className="text-red-600 text-sm">{errors.country.message}</span>
        )}
      </div>
      
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create Vendor"}
      </Button>
    </form>
  );
}
```

---

## Routing & Navigation

### App Router Structure

```
src/app/
├── (enterprise)/                    # Authenticated routes
│   ├── layout.tsx                   # Enterprise shell wrapper
│   ├── dashboard/page.tsx           # /dashboard
│   ├── vendors/
│   │   ├── page.tsx                 # /vendors
│   │   ├── [id]/page.tsx            # /vendors/[id]
│   │   └── [id]/edit/page.tsx       # /vendors/[id]/edit
│   ├── onboarding/page.tsx          # /onboarding
│   ├── verification/page.tsx        # /verification
│   ├── risk/page.tsx                # /risk
│   ├── contracts/page.tsx           # /contracts
│   ├── rfx/page.tsx                 # /rfx
│   ├── compliance/page.tsx          # /compliance
│   ├── master-data/page.tsx         # /master-data
│   ├── performance/page.tsx         # /performance
│   ├── platform/                    # Super Admin routes
│   │   ├── dashboard/page.tsx       # /platform/dashboard
│   │   └── ...
│   └── ...
├── (public)/                        # Public routes
│   ├── onboard/page.tsx             # /public/onboard
│   ├── apply/page.tsx               # /public/apply
│   ├── rfx-status/page.tsx          # /public/rfx-status
│   └── invoice-status/page.tsx      # /public/invoice-status
├── auth/
│   ├── login/page.tsx               # /login
│   ├── forgot-password/page.tsx     # /auth/forgot-password
│   ├── reset-password/page.tsx      # /auth/reset-password
│   ├── otp/page.tsx                 # /auth/otp
│   └── ...
├── login/page.tsx                   # /login (alt route)
├── signup/page.tsx                  # /signup
└── layout.tsx                       # Root layout
```

### Creating New Routes

1. **Create directory structure**:

   ```bash
   mkdir -p src/app/\(enterprise\)/my-feature
   ```

2. **Add page component** (`src/app/(enterprise)/my-feature/page.tsx`):

   ```typescript
   "use client";
   
   import { useAuthStore } from "@/stores/auth-store";
   import { ProtectedRoute } from "@/components/ProtectedRoute";
   
   export default function MyFeaturePage() {
     const user = useAuthStore((s) => s.user);
     
     return (
       <ProtectedRoute permission="my_feature.view">
         <div className="space-y-4">
           <h1>My Feature</h1>
           <p>Welcome, {user?.name}!</p>
         </div>
       </ProtectedRoute>
     );
   }
   ```

3. **Add to navigation** in `src/config/navigation.ts`:

   ```typescript
   export const clientAdminNav: NavSection[] = [
     {
       labelKey: "navSection.procurement",
       items: [
         // ... existing items
         {
           href: "/my-feature",
           labelKey: "nav.myFeature",  // ← Will be translated
           icon: Sparkles,
           permission: "my_feature.view",
         },
       ],
     },
   ];
   ```

4. **Add translation key** in `src/i18n/messages.ts`:

   ```typescript
   export const messages = {
     en: {
       "nav.myFeature": "My Feature",
       // ...
     },
     ar: {
       "nav.myFeature": "ميزتي",
       // ...
     },
   };
   ```

### Navigation Helpers

#### Get Home Route for Role

```typescript
import { getHomeRouteForRole } from "@/config/role-home";

const homeRoute = getHomeRouteForRole("client_admin"); // Returns "/dashboard"
```

#### Filter Navigation by Permission

```typescript
import { getRoleNavigation } from "@/config/navigation";
import { filterNav } from "@/lib/nav-filter";
import { useAuthStore } from "@/stores/auth-store";

export function NavigationSidebar() {
  const role = useAuthStore((s) => s.user?.role ?? null);
  const roleNav = getRoleNavigation(role);
  const visibleNav = filterNav(roleNav, role);
  
  return (
    <nav>
      {visibleNav.map((section) => (
        <div key={section.labelKey}>
          {section.items.map((item) => (
            <a key={item.href} href={item.href}>
              {item.labelKey}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
```

---

## Modules & Features

### Module Structure

Modules are **feature bundles** that group related components & logic:

```
src/modules/
├── ai/                           # AI features
│   ├── ai-summary-card.tsx       # AI-powered summary
│   ├── ai-risk-strip.tsx         # Risk insights
│   ├── ai-insight-list.tsx       # Insights list
│   └── copilot-panel.tsx         # Copilot drawer
├── dashboard/                    # Role-specific dashboards
│   ├── role-dashboard-router.tsx # Routes to correct dashboard
│   ├── dashboard-home.tsx        # Default dashboard
│   ├── finance-dashboard.tsx     # Finance dashboard
│   └── ...
├── procurement/                  # Vendor lifecycle
│   └── procurement-workspace.tsx # Main workspace
├── onboarding/                   # Onboarding flow
│   └── ...
├── master-data/                  # Master data mgmt
│   └── ...
└── enterprise/                   # Enterprise features
    ├── command-palette.tsx       # ⌘K search
    └── theme-toggle.tsx          # Theme switcher
```

### Creating a New Module

1. **Create module directory**:

   ```bash
   mkdir -p src/modules/my-feature
   ```

2. **Create main component** (`src/modules/my-feature/my-feature-workspace.tsx`):

   ```typescript
   "use client";
   
   import { useMyFeatureStore } from "@/stores/my-feature-store";
   import { MyFeatureList } from "./my-feature-list";
   import { MyFeatureDetail } from "./my-feature-detail";
   
   export function MyFeatureWorkspace() {
     const items = useMyFeatureStore((s) => s.items);
     
     return (
       <div className="grid grid-cols-2 gap-4">
         <MyFeatureList items={items} />
         <MyFeatureDetail />
       </div>
     );
   }
   ```

3. **Create sub-components** in module:

   ```typescript
   // src/modules/my-feature/my-feature-list.tsx
   export function MyFeatureList({ items }: { items: string[] }) {
     return (
       <div className="space-y-2">
         {items.map((item) => (
           <div key={item}>{item}</div>
         ))}
       </div>
     );
   }
   ```

4. **Export from page**:

   ```typescript
   // src/app/(enterprise)/my-feature/page.tsx
   import { MyFeatureWorkspace } from "@/modules/my-feature/my-feature-workspace";
   
   export default function MyFeaturePage() {
     return <MyFeatureWorkspace />;
   }
   ```

---

## Internationalization (i18n)

### Supported Languages

- **English** (en)
- **Arabic** (ar) with RTL support

### Message Structure

```typescript
// src/i18n/messages.ts
export const messages = {
  en: {
    "nav.dashboard": "Dashboard",
    "nav.vendors": "Vendors",
    "page.vendors.title": "Vendor Directory",
    "page.vendors.description": "Manage your vendor network",
    "button.create": "Create",
    "button.edit": "Edit",
    "button.delete": "Delete",
    "status.active": "Active",
    "status.inactive": "Inactive",
  },
  ar: {
    "nav.dashboard": "لوحة المعلومات",
    "nav.vendors": "الموردون",
    "page.vendors.title": "دليل الموردين",
    "page.vendors.description": "إدارة شبكة الموردين الخاصة بك",
    "button.create": "إنشاء",
    "button.edit": "تحرير",
    "button.delete": "حذف",
    "status.active": "نشط",
    "status.inactive": "غير نشط",
  },
};
```

### Using Translations

```typescript
"use client";

import { useTranslation } from "@/hooks/use-translation";

export function MyComponent() {
  const { t, locale, dir } = useTranslation();
  
  return (
    <div dir={dir}>
      <h1>{t("page.vendors.title")}</h1>
      <p>{t("page.vendors.description")}</p>
      <p>Current locale: {locale}</p>
    </div>
  );
}
```

### Changing Language

```typescript
import { useLocaleStore } from "@/stores/locale-store";

export function LanguageSwitcher() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  
  return (
    <>
      <button onClick={() => setLocale("en")}>English</button>
      <button onClick={() => setLocale("ar")}>العربية</button>
      <p>Current: {locale}</p>
    </>
  );
}
```

### Adding New Translations

1. **Add key to messages**:

   ```typescript
   export const messages = {
     en: {
       // ... existing
       "my_feature.title": "My New Feature",
       "my_feature.description": "This is my feature",
     },
     ar: {
       // ... existing
       "my_feature.title": "ميزتي الجديدة",
       "my_feature.description": "هذه ميزتي",
     },
   };
   ```

2. **Use in component**:

   ```typescript
   const { t } = useTranslation();
   return <h1>{t("my_feature.title")}</h1>;
   ```

---

## AI Features

### AI Modules

Located in `src/modules/ai/`:

#### 1. **AI Summary Card** (`ai-summary-card.tsx`)

Displays AI-generated summary of an entity (vendor, contract, etc.):

```typescript
<AiSummaryCard
  title="Vendor Risk Summary"
  summary="Northwind Logistics shows low financial risk but moderate compliance gaps."
  metrics={[
    { label: "Financial Risk", value: "Low", color: "green" },
    { label: "Compliance", value: "Medium", color: "amber" },
  ]}
/>
```

#### 2. **AI Risk Strip** (`ai-risk-strip.tsx`)

Risk assessment visualization with recommendations:

```typescript
<AiRiskStrip
  riskLevel="medium"
  riskFactors={["Delayed payments", "Missing ESG docs"]}
  recommendations={[
    "Schedule compliance audit",
    "Request ESG certification",
  ]}
/>
```

#### 3. **AI Insight List** (`ai-insight-list.tsx`)

List of actionable AI insights:

```typescript
<AiInsightList
  insights={[
    { id: "1", title: "Payment Risk Detected", severity: "high" },
    { id: "2", title: "Missing Documentation", severity: "medium" },
  ]}
/>
```

#### 4. **AI Workflow Hub** (`ai-workflow-hub.tsx`)

Enterprise AI workflow cockpit for role-specific alerts, metrics, and task queues.

- Uses `useAiWorkflowStore()` and the `AiWorkflowHub` module in `src/modules/ai-workflows/ai-workflow-hub.tsx`
- Loads mock workflow tasks and alerts through `src/services/ai-workflow-service.ts`
- Supports search, status filters, pagination, and permission-gated task actions
- Exposes the route `/ai/workflows` under `src/app/(enterprise)/ai/workflows/page.tsx`
- Enforces role access with `ProtectedRoute permission="ai.workflows.view"`
- Enables management actions for users with `ai.workflows.manage`
- Includes role-specific data for `super_admin`, `platform_admin`, `client_admin`, `procurement_admin`, `finance_admin`, `security_admin`, `support_agent`, and `viewer`
- Uses semantic theme tokens for light and dark mode compatibility

Example route integration:

```tsx
import { AiWorkflowHub } from "@/modules/ai-workflows/ai-workflow-hub";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function AiWorkflowPage() {
  return (
    <ProtectedRoute permission="ai.workflows.view">
      <AiWorkflowHub />
    </ProtectedRoute>
  );
}
```

#### 5. **Copilot Panel** (`copilot-panel.tsx`)

Conversational AI drawer (integrated into enterprise shell):

```typescript
<CopilotPanel
  onQuery={(query) => console.log("Query:", query)}
/>
```

### Integrating AI Features

```typescript
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";
import { AiRiskStrip } from "@/modules/ai/ai-risk-strip";

export function VendorDetail() {
  return (
    <div className="space-y-4">
      <AiSummaryCard
        title="AI Assessment"
        summary="Based on our analysis..."
      />
      <AiRiskStrip riskLevel="low" />
    </div>
  );
}
```

---

## Step-by-Step Feature Implementation

### Checklist for Adding a New Feature

Use this checklist when building any new feature:

#### 1. **Define Types** ✓

- [ ] Add TypeScript interfaces to `src/types/index.ts`
- [ ] Define entity (e.g., `MyFeature`, `MyFeatureStatus`)

```typescript
// src/types/index.ts
export interface MyFeature {
  id: string;
  name: string;
  status: "active" | "inactive";
  createdAt: string;
}
```

#### 2. **Create Seed Data** ✓

- [ ] Create `src/data/my-feature.ts` with seed data

```typescript
export interface MyFeature { ... }
export const seedMyFeature: MyFeature[] = [
  { id: "m-001", name: "Feature 1", status: "active", createdAt: "..." },
];
```

#### 3. **Add Permissions** ✓

- [ ] Add permission types to `src/types/index.ts`
- [ ] Add permission labels to `src/config/permissions.ts`
- [ ] Add permissions to roles in `src/config/roles.ts`

```typescript
// src/types/index.ts
export type Permission = ... | "my_feature.view" | "my_feature.edit" | ...;

// src/config/permissions.ts
"my_feature.view": "View my feature",
"my_feature.edit": "Edit my feature",

// src/config/roles.ts
client_admin: [..., "my_feature.view", "my_feature.edit"],
```

#### 4. **Create Store (if needed)** ✓

- [ ] Create `src/stores/my-feature-store.ts` with Zustand

```typescript
export const useMyFeatureStore = create<MyFeatureState>((set) => ({
  items: structuredClone(seedMyFeature),
  updateItem: (id, patch) => set(/* ... */),
}));
```

#### 5. **Update App Data Store** ✓

- [ ] Add field to `src/stores/app-data-store.ts`
- [ ] Initialize with seed data
- [ ] Add update methods

```typescript
interface AppDataState {
  myFeature: MyFeature[];
  updateMyFeature: (id: string, patch: Partial<MyFeature>) => void;
}

export const useAppDataStore = create<AppDataState>((set) => ({
  myFeature: structuredClone(seedMyFeature),
  updateMyFeature: (id, patch) => set(/* ... */),
}));
```

#### 6. **Create Pages & Routes** ✓

- [ ] Create `src/app/(enterprise)/my-feature/page.tsx`
- [ ] Optionally add detail page: `src/app/(enterprise)/my-feature/[id]/page.tsx`
- [ ] Add `ProtectedRoute` with permission check

```typescript
export default function MyFeaturePage() {
  return (
    <ProtectedRoute permission="my_feature.view">
      <MyFeatureWorkspace />
    </ProtectedRoute>
  );
}
```

#### 7. **Create Components** ✓

- [ ] Create module in `src/modules/my-feature/`
- [ ] Build main workspace component
- [ ] Build sub-components (list, detail, form)

```typescript
// src/modules/my-feature/my-feature-workspace.tsx
export function MyFeatureWorkspace() { ... }

// src/modules/my-feature/my-feature-list.tsx
export function MyFeatureList() { ... }

// src/modules/my-feature/my-feature-detail.tsx
export function MyFeatureDetail() { ... }

// src/modules/my-feature/my-feature-form.tsx
export function MyFeatureForm() { ... }
```

#### 8. **Add Navigation** ✓

- [ ] Add nav item to `src/config/navigation.ts` for relevant roles
- [ ] Use correct permission guard
- [ ] Use Lucide icon

```typescript
{
  href: "/my-feature",
  labelKey: "nav.myFeature",
  icon: Sparkles,
  permission: "my_feature.view",
}
```

#### 9. **Add Translations** ✓

- [ ] Add translation keys to `src/i18n/messages.ts`
- [ ] Translate to English and Arabic

```typescript
export const messages = {
  en: {
    "nav.myFeature": "My Feature",
    "page.myFeature.title": "My Feature",
  },
  ar: {
    "nav.myFeature": "ميزتي",
    "page.myFeature.title": "ميزتي",
  },
};
```

#### 10. **Protect UI Elements** ✓

- [ ] Use `PermissionGate` for buttons
- [ ] Use `can()` for conditional rendering
- [ ] Use `ProtectedRoute` for pages

```typescript
<PermissionGate permission="my_feature.edit">
  <button>Edit</button>
</PermissionGate>
```

#### 11. **Handle Forms** ✓

- [ ] Use React Hook Form + Zod for validation
- [ ] Create form component with schema
- [ ] Handle submit with error/success toasts

```typescript
const schema = z.object({ name: z.string().min(2) });
const { register, handleSubmit, formState } = useForm({
  resolver: zodResolver(schema),
});
```

#### 12. **Add to AI (Optional)** ✓

- [ ] Integrate AI summary cards
- [ ] Add AI insights
- [ ] Connect to copilot

```typescript
<AiSummaryCard title="AI Assessment" summary="..." />
```

#### 13. **Test Access Control** ✓

- [ ] Login as each role
- [ ] Verify permissions enforced
- [ ] Verify navigation hidden for unauthorized roles
- [ ] Verify 403 on direct navigation

#### 14. **Test Internationalization** ✓

- [ ] Switch to Arabic
- [ ] Verify all text translated
- [ ] Verify RTL layout correct

#### 15. **Test on Mobile** ✓

- [ ] Verify responsive layout
- [ ] Check mobile navigation
- [ ] Test touch interactions

---

## Common Patterns & Best Practices

### Pattern 1: Protected List View

```typescript
"use client";

import { useAppDataStore } from "@/stores/app-data-store";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PermissionGate } from "@/components/PermissionGate";
import { Button } from "@/components/ui/button";

export function VendorListPage() {
  const vendors = useAppDataStore((s) => s.vendors);
  
  return (
    <ProtectedRoute permission="vendors.view">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1>Vendors</h1>
          
          <PermissionGate permission="vendors.create">
            <Button>Create Vendor</Button>
          </PermissionGate>
        </div>
        
        <div className="grid gap-2">
          {vendors.map((vendor) => (
            <div key={vendor.id} className="border p-4 rounded">
              <h2>{vendor.name}</h2>
              
              <PermissionGate permission="vendors.edit">
                <Button size="sm">Edit</Button>
              </PermissionGate>
              
              <PermissionGate permission="vendors.delete">
                <Button size="sm" variant="ghost">Delete</Button>
              </PermissionGate>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
```

### Pattern 2: Detail Page with Actions

```typescript
"use client";

import { useParams } from "next/navigation";
import { useAppDataStore } from "@/stores/app-data-store";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PermissionGate } from "@/components/PermissionGate";
import { useTranslation } from "@/hooks/use-translation";

export default function VendorDetailPage() {
  const params = useParams<{ id: string }>();
  const { t } = useTranslation();
  
  const vendor = useAppDataStore(
    (s) => s.vendors.find((v) => v.id === params.id)
  );
  
  if (!vendor) {
    return <div>{t("error.notFound")}</div>;
  }
  
  return (
    <ProtectedRoute permission="vendors.view">
      <div className="space-y-4">
        <h1>{vendor.name}</h1>
        
        <div className="grid gap-2">
          <p>Country: {vendor.country}</p>
          <p>Status: {vendor.status}</p>
        </div>
        
        <div className="flex gap-2">
          <PermissionGate permission="vendors.edit">
            <Button href={`/vendors/${vendor.id}/edit`}>
              {t("button.edit")}
            </Button>
          </PermissionGate>
          
          <PermissionGate permission="vendors.delete">
            <Button variant="ghost" onClick={() => {
              useAppDataStore.setState((s) => ({
                vendors: s.vendors.filter((v) => v.id !== vendor.id),
              }));
            }}>
              {t("button.delete")}
            </Button>
          </PermissionGate>
        </div>
      </div>
    </ProtectedRoute>
  );
}
```

### Pattern 3: Create/Edit Form

```typescript
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useAppDataStore } from "@/stores/app-data-store";

const vendorSchema = z.object({
  name: z.string().min(2),
  country: z.string().min(2),
});

type VendorFormData = z.infer<typeof vendorSchema>;

export function VendorForm({ vendorId }: { vendorId?: string }) {
  const router = useRouter();
  const { register, handleSubmit, formState, reset } = useForm<VendorFormData>({
    resolver: zodResolver(vendorSchema),
  });
  
  const vendor = useAppDataStore(
    (s) => s.vendors.find((v) => v.id === vendorId)
  );
  
  const updateVendor = useAppDataStore((s) => s.updateVendor);
  
  async function onSubmit(data: VendorFormData) {
    try {
      if (vendor) {
        updateVendor(vendor.id, data);
        toast.success("Vendor updated!");
      } else {
        // Create new vendor
        toast.success("Vendor created!");
      }
      router.push("/vendors");
    } catch (error) {
      toast.error("Error saving vendor");
    }
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input placeholder="Name" defaultValue={vendor?.name} {...register("name")} />
      <Input placeholder="Country" defaultValue={vendor?.country} {...register("country")} />
      <Button type="submit" disabled={formState.isSubmitting}>
        {vendorId ? "Update" : "Create"} Vendor
      </Button>
    </form>
  );
}
```

### Pattern 4: Data Table with Sorting & Filtering

```typescript
"use client";

import { useMemo, useState } from "react";
import { useAppDataStore } from "@/stores/app-data-store";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function VendorTable() {
  const vendors = useAppDataStore((s) => s.vendors);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "spendYtd">("name");
  
  const filtered = useMemo(() => {
    return vendors
      .filter((v) =>
        v.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === "name") {
          return a.name.localeCompare(b.name);
        }
        return b.spendYtd - a.spendYtd;
      });
  }, [vendors, search, sortBy]);
  
  return (
    <div className="space-y-4">
      <Input
        placeholder="Search vendors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead onClick={() => setSortBy("name")}>Name</TableHead>
            <TableHead onClick={() => setSortBy("spendYtd")}>Spend</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((vendor) => (
            <TableRow key={vendor.id}>
              <TableCell>{vendor.name}</TableCell>
              <TableCell>${vendor.spendYtd.toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
```

### Pattern 5: Toast Notifications

```typescript
import { toast } from "sonner";

// Success
toast.success("Feature created successfully!");

// Error
toast.error("Failed to create feature");

// Info
toast.info("Processing your request...");

// Custom
toast("Custom message", {
  description: "Additional details",
  action: {
    label: "Undo",
    onClick: () => console.log("Undone"),
  },
});
```

### Pattern 6: Loading & Error States

```typescript
"use client";

import { useState, useEffect } from "react";

export function MyComponent() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/data");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error occurred");
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data</div>;
  
  return <div>{/* Render data */}</div>;
}
```

### Pattern 7: Conditional Rendering by Role

```typescript
"use client";

import { useAuthStore } from "@/stores/auth-store";
import { can } from "@/lib/rbac";

export function RoleSpecificContent() {
  const role = useAuthStore((s) => s.user?.role ?? null);
  
  return (
    <div className="space-y-4">
      {can(role, "platform.view") && (
        <div>Platform analytics</div>
      )}
      
      {can(role, "vendors.view") && (
        <div>Vendor list</div>
      )}
      
      {can(role, "compliance.view") && (
        <div>Compliance dashboard</div>
      )}
    </div>
  );
}
```

### Best Practices

1. **Always protect routes & components**
   - Use `ProtectedRoute` wrapper on pages
   - Use `PermissionGate` for sensitive actions

2. **Type everything**
   - Define interfaces in `src/types/index.ts`
   - Use `z.infer<typeof schema>` for form data types

3. **Use semantic HTML**
   - `<button>` for actions, `<a>` for navigation
   - Proper heading hierarchy
   - ARIA labels where needed

4. **Handle loading & error states**
   - Always show spinner during async operations
   - Communicate errors to user via toast

5. **Translate all user-facing text**
   - Add translation keys to `src/i18n/messages.ts`
   - Never hardcode English/Arabic text

6. **Keep components focused**
   - One responsibility per component
   - Extract sub-components for complex views

7. **Use Zustand for shared state**
   - Auth, theme, locale, app data
   - Avoid prop drilling

8. **Validate all forms**
   - Use Zod for runtime validation
   - Show field-level errors

9. **Test permission combinations**
   - Test all roles can access what they should
   - Test unauthorized roles get blocked

10. **Mobile-first responsive design**
    - Use Tailwind responsive classes
    - Test on mobile/tablet/desktop

---

## Demo Credentials & Testing

### Quick Login Shortcuts

On the login page (`/login`), use the role quick-login buttons to skip OTP:

| Role | Button | Credentials |
|------|--------|-------------|
| Platform Admin | Click button | Instant login |
| Procurement Admin | Click button | Instant login |
| Vendor User | Click button | Instant login |
| Executive Viewer | Click button | Instant login |
| Finance Admin | Click button | Instant login |
| Security Admin | Click button | Instant login |
| Support Agent | Click button | Instant login |

### Manual Login (with OTP)

1. Enter email: `super@acme.com`
2. Enter password: `demo`
3. Complete OTP (any 4+ digit code)

### Test Scenarios

#### Test 1: Create Vendor (Procurement Admin)

1. Login as `admin@acme.com` (Procurement Admin)
2. Navigate to `/vendors`
3. Click "Create Vendor"
4. Fill form and submit
5. Verify vendor appears in list

#### Test 2: Access Denied (Viewer)

1. Login as `viewer@acme.com` (Viewer)
2. Try to navigate to `/vendors/v-001/edit`
3. Verify redirect to `/access-denied`

#### Test 3: Multilingual Support

1. Login as any role
2. Click language toggle
3. Switch between English/Arabic
4. Verify all text translated
5. Verify RTL layout in Arabic

#### Test 4: Theme Toggle

1. Login
2. Click theme toggle (sun/moon icon)
3. Switch between light/dark
4. Verify theme persists after refresh

#### Test 5: Vendor Portal

1. Login as `vendor@northwind.com` (Vendor User)
2. Navigate to `/vendor/dashboard`
3. Verify only vendor portal routes visible
4. Try accessing `/vendors` → should redirect or deny

---

## Implementation Workflow

### When Starting a New Feature

1. **Read this guide** thoroughly
2. **Understand the existing patterns** by reviewing similar features
3. **Follow the checklist** in [Step-by-Step Feature Implementation](#step-by-step-feature-implementation)
4. **Use the patterns** from [Common Patterns & Best Practices](#common-patterns--best-practices)
5. **Test thoroughly** with multiple roles
6. **Verify translations** in both languages
7. **Test mobile responsiveness**

### Example: Adding "Vendor Notes" Feature

```
✓ Step 1: Define Type
  - Add VendorNote interface to src/types/index.ts

✓ Step 2: Create Seed Data
  - Create src/data/vendor-notes.ts

✓ Step 3: Add Permissions
  - Add "vendor_notes.view", "vendor_notes.create" permissions

✓ Step 4: Create Store
  - Create src/stores/vendor-notes-store.ts with Zustand

✓ Step 5: Update App Store
  - Add vendorNotes field to src/stores/app-data-store.ts

✓ Step 6: Create Routes
  - Create src/app/(enterprise)/vendor-notes/page.tsx

✓ Step 7: Create Components
  - Create src/modules/vendor-notes/ directory with:
    - vendor-notes-workspace.tsx
    - vendor-notes-list.tsx
    - vendor-notes-form.tsx
    - vendor-note-detail.tsx

✓ Step 8: Add Navigation
  - Add to clientAdminNav in src/config/navigation.ts

✓ Step 9: Add Translations
  - Add keys to src/i18n/messages.ts (EN + AR)

✓ Step 10: Protect UI
  - Use PermissionGate for actions
  - Use ProtectedRoute for pages

✓ Step 11: Test All Roles
  - Verify each role access is correct

✓ Step 12: Test Internationalization
  - Switch to Arabic, verify layout & translations

✓ Step 13: Test Responsiveness
  - Verify mobile layout works
```

---

## Quick Reference

### File Locations

| What | Where |
|------|-------|
| Types | `src/types/index.ts` |
| Roles & Permissions | `src/config/roles.ts`, `src/config/permissions.ts` |
| Navigation | `src/config/navigation.ts` |
| Seed Data | `src/data/*.ts` |
| Stores | `src/stores/*.ts` |
| UI Components | `src/components/ui/` |
| Pages | `src/app/(enterprise)/*/page.tsx` |
| Modules | `src/modules/*/` |
| Layouts | `src/layouts/*.tsx` |
| Translations | `src/i18n/messages.ts` |
| Utilities | `src/lib/*.ts` |

### Common Commands

```bash
# Development
npm run dev                # Start dev server (http://localhost:3000)

# Build
npm run build             # Build for production
npm run start             # Start production server

# Linting
npm run lint             # Run ESLint
```

### Useful Hooks

```typescript
// Authentication
const { user, logout } = useAuthStore();

// Data
const { vendors, updateVendor } = useAppDataStore();

// Theme
const { theme, setTheme } = useThemeStore();

// Locale/i18n
const { t, locale, dir } = useTranslation();

// Notifications
const { notify } = useNotificationStore();
```

### Useful Components

```typescript
// Layout
<Card>, <CardHeader>, <CardContent>, <CardTitle>

// Inputs
<Input>, <Select>, <Checkbox>, <Switch>, <Button>

// Dialogs
<Dialog>, <Sheet>, <Popover>, <Tooltip>

// Display
<Badge>, <Avatar>, <Table>, <Tabs>, <Accordion>

// Lists
<ScrollArea>, <Separator>

// Access Control
<PermissionGate>, <ProtectedRoute>
```

---

## Support & Next Steps

### To Add a Feature

1. Copy a **similar existing feature** as template
2. Follow the **checklist** above
3. Reference the **common patterns**
4. Test with **all demo roles**
5. Verify **translations** work
6. Check **mobile responsiveness**

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Permission denied | Check `src/config/roles.ts` for role permissions |
| Navigation not showing | Verify permission guard in `src/config/navigation.ts` |
| Text not translating | Add key to `src/i18n/messages.ts` (EN + AR) |
| Data not updating | Check store methods in `src/stores/app-data-store.ts` |
| Component not rendering | Check `ProtectedRoute` permission |

---

**Last Updated**: May 2026  
**Version**: 1.0  
**Maintained By**: Development Team
