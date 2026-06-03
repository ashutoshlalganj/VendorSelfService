import type { RoleId } from "@/types";

export function getHomeRouteForRole(role: RoleId) {
  if (role === "vendor_user") return "/vendor/dashboard";
  if (role === "super_admin" || role === "platform_admin") return "/platform/dashboard";
  return "/dashboard";
}

