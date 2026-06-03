"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { can } from "@/lib/rbac";
import { VendorShell } from "@/layouts/vendor-shell";

export function VendorGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);
  const mfaRequired = useAuthStore((s) => s.mfaRequired);
  const otpVerified = useAuthStore((s) => s.otpVerified);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (mfaRequired && !otpVerified) {
      router.replace("/auth/otp");
      return;
    }
    if (!can(user.role, "vendor_portal.access")) {
      router.replace("/access-denied");
    }
  }, [hydrated, user, mfaRequired, otpVerified, router]);

  if (!hydrated || !user || (mfaRequired && !otpVerified) || !can(user.role, "vendor_portal.access")) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Opening vendor workspace…
      </div>
    );
  }

  return <VendorShell>{children}</VendorShell>;
}

function useAuthHydrated() {
  const [hydrated, setHydrated] = useState(() => {
    try {
      return useAuthStore.persist?.hasHydrated?.() ?? false;
    } catch {
      return true;
    }
  });
  useEffect(() => {
    try {
      return useAuthStore.persist?.onFinishHydration?.(() => setHydrated(true));
    } catch {
      return undefined;
    }
  }, []);
  return hydrated;
}
