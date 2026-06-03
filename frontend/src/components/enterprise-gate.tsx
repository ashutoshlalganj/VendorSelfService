"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { EnterpriseShell } from "@/layouts/enterprise-shell";

export function EnterpriseGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);
  const mfaRequired = useAuthStore((s) => s.mfaRequired);
  const otpVerified = useAuthStore((s) => s.otpVerified);
  const sessionExpired = useAuthStore((s) => s.sessionExpired);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role === "vendor_user") {
      router.replace("/vendor/dashboard");
      return;
    }
    if (sessionExpired) {
      router.replace("/auth/session-expired");
      return;
    }
    if (mfaRequired && !otpVerified) {
      router.replace("/auth/otp");
    }
  }, [hydrated, user, mfaRequired, otpVerified, sessionExpired, router]);

  if (!hydrated || !user || user.role === "vendor_user") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Preparing workspace…
      </div>
    );
  }

  if (mfaRequired && !otpVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Redirecting to secure sign-in…
      </div>
    );
  }

  return <EnterpriseShell>{children}</EnterpriseShell>;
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
