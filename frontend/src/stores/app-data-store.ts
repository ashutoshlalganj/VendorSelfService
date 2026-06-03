import { create } from "zustand";
import type { Vendor, VerificationCase } from "@/types";
import { seedVendors } from "@/data/vendors";
import { seedVerification } from "@/data/verification";

interface AppDataState {
  vendors: Vendor[];
  verification: VerificationCase[];
  removeVendor: (id: string) => void;
  updateVendor: (id: string, patch: Partial<Vendor>) => void;
  updateVendorStatus: (id: string, status: Vendor["status"]) => void;
  updateVendorSegment: (id: string, segment: Vendor["segment"]) => void;
  updateVerificationStatus: (id: string, status: VerificationCase["status"]) => void;
}

export const useAppDataStore = create<AppDataState>((set) => ({
  vendors: structuredClone(seedVendors),
  verification: structuredClone(seedVerification),
  removeVendor: (id) =>
    set((s) => ({ vendors: s.vendors.filter((v) => v.id !== id) })),
  updateVendor: (id, patch) =>
    set((s) => ({
      vendors: s.vendors.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    })),
  updateVendorStatus: (id, status) =>
    set((s) => ({
      vendors: s.vendors.map((v) => (v.id === id ? { ...v, status } : v)),
    })),
  updateVendorSegment: (id, segment) =>
    set((s) => ({
      vendors: s.vendors.map((v) => (v.id === id ? { ...v, segment } : v)),
    })),
  updateVerificationStatus: (id, status) =>
    set((s) => ({
      verification: s.verification.map((c) =>
        c.id === id ? { ...c, status } : c,
      ),
    })),
}));
