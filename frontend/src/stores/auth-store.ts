import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User, RoleId } from "@/types";
import { STORAGE } from "@/constants/storage-keys";
import { mockDelay } from "@/services/mock-delay";

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "marcus.vance@hospital.com": {
    password: "demo",
    user: {
      id: "u-marcus",
      name: "Marcus Vance",
      email: "marcus.vance@hospital.com",
      role: "client_admin",
      tenantId: "t-acme",
      tenantName: "MedVibe Premium Healthcare Workspace",
    },
  },
  "patient@medvibe.com": {
    password: "demo",
    user: {
      id: "u-patient",
      name: "Sarah Jenkins",
      email: "patient@medvibe.com",
      role: "vendor_user",
      tenantId: "t-acme",
      tenantName: "MedVibe Premium Healthcare Workspace",
    },
  },
  "super@acme.com": {
    password: "demo",
    user: {
      id: "u-super",
      name: "Jordan Blake",
      email: "super@acme.com",
      role: "super_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "platform@acme.com": {
    password: "demo",
    user: {
      id: "u-platform",
      name: "Avery Park",
      email: "platform@acme.com",
      role: "platform_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "admin@acme.com": {
    password: "demo",
    user: {
      id: "u-admin",
      name: "Priya Desai",
      email: "admin@acme.com",
      role: "client_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "procurement@acme.com": {
    password: "demo",
    user: {
      id: "u-procurement",
      name: "Rina Kapoor",
      email: "procurement@acme.com",
      role: "procurement_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "finance@acme.com": {
    password: "demo",
    user: {
      id: "u-finance",
      name: "Daniel Moore",
      email: "finance@acme.com",
      role: "finance_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "security@acme.com": {
    password: "demo",
    user: {
      id: "u-security",
      name: "Nora Singh",
      email: "security@acme.com",
      role: "security_admin",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "support@acme.com": {
    password: "demo",
    user: {
      id: "u-support",
      name: "Leo Martin",
      email: "support@acme.com",
      role: "support_agent",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "vendor@northwind.com": {
    password: "demo",
    user: {
      id: "u-vendor",
      name: "Elena Rossi",
      email: "vendor@northwind.com",
      role: "vendor_user",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
  "viewer@acme.com": {
    password: "demo",
    user: {
      id: "u-viewer",
      name: "Marcus Chen",
      email: "viewer@acme.com",
      role: "viewer",
      tenantId: "t-acme",
      tenantName: "Acme Global Procurement",
    },
  },
};

interface AuthState {
  user: User | null;
  mfaRequired: boolean;
  otpVerified: boolean;
  sessionExpired: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  verifyOtp: (code: string) => Promise<boolean>;
  completeMfa: () => void;
  logout: () => void;
  setRole: (role: RoleId) => void;
  setSessionExpired: (v: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      mfaRequired: false,
      otpVerified: false,
      sessionExpired: false,
      login: async (email, password) => {
        await mockDelay(500);
        const row = DEMO_USERS[email.toLowerCase()];
        if (!row || row.password !== password) {
          return { ok: false, error: "Invalid credentials" };
        }
        set({
          user: row.user,
          mfaRequired: true,
          otpVerified: false,
          sessionExpired: false,
        });
        return { ok: true };
      },
      verifyOtp: async (code) => {
        await mockDelay(400);
        if (code.length < 4) return false;
        set({ otpVerified: true, mfaRequired: false });
        return true;
      },
      completeMfa: () => set({ mfaRequired: false, otpVerified: true }),
      logout: () =>
        set({ user: null, mfaRequired: false, otpVerified: false, sessionExpired: false }),
      setRole: (role) => {
        const u = get().user;
        if (!u) return;
        set({ user: { ...u, role } });
      },
      setSessionExpired: (v) => set({ sessionExpired: v }),
    }),
    {
      name: STORAGE.auth,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        user: s.user,
        mfaRequired: s.mfaRequired,
        otpVerified: s.otpVerified,
      }),
    },
  ),
);

export function quickLoginAs(role: RoleId) {
  const email = roleToEmail[role];
  const row = DEMO_USERS[email];
  useAuthStore.setState({
    user: row.user,
    mfaRequired: false,
    otpVerified: true,
    sessionExpired: false,
  });
}

const roleToEmail: Record<RoleId, string> = {
  super_admin: "super@acme.com",
  platform_admin: "platform@acme.com",
  client_admin: "admin@acme.com",
  procurement_admin: "procurement@acme.com",
  finance_admin: "finance@acme.com",
  security_admin: "security@acme.com",
  support_agent: "support@acme.com",
  vendor_user: "vendor@northwind.com",
  viewer: "viewer@acme.com",
};
