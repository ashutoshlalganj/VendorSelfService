import type { Permission, RoleId } from "@/types";
import { roleHasPermission } from "@/config/roles";

export function can(userRole: RoleId | null, permission: Permission) {
  if (!userRole) return false;
  return roleHasPermission(userRole, permission);
}

export function canAny(userRole: RoleId | null, permissions: Permission[]) {
  return permissions.some((p) => can(userRole, p));
}

export function canAll(userRole: RoleId | null, permissions: Permission[]) {
  return permissions.every((p) => can(userRole, p));
}
