"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Permission } from "@/types";
import { useAuthStore } from "@/stores/auth-store";
import { can } from "@/lib/rbac";

export function ProtectedRoute({
  permission,
  children,
}: {
  permission: Permission;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);
  const otpVerified = useAuthStore((s) => s.otpVerified);
  const mfaRequired = useAuthStore((s) => s.mfaRequired);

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
    if (!can(user.role, permission)) {
      router.replace("/403");
    }
  }, [hydrated, user, otpVerified, mfaRequired, permission, router]);

  if (!hydrated || !user || (mfaRequired && !otpVerified) || !can(user.role, permission)) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
        Checking access…
      </div>
    );
  }

  return children;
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
