"use client";

import type { Permission } from "@/types";
import { useAuthStore } from "@/stores/auth-store";
import { can } from "@/lib/rbac";

export function PermissionGate({
  permission,
  children,
  fallback = null,
}: {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const role = useAuthStore((s) => s.user?.role ?? null);
  if (!can(role, permission)) return fallback;
  return children;
}
