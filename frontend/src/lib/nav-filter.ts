import type { RoleId } from "@/types";
import { can } from "@/lib/rbac";
import type { NavSection } from "@/config/navigation";

export function filterNav(role: RoleId | null, sections: NavSection[]): NavSection[] {
  if (!role) return [];
  return sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => !item.permission || can(role, item.permission)),
    }))
    .filter((s) => s.items.length > 0);
}
