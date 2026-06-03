import type { RoleId } from "@/types";

export type RoleShellVariant =
  | "platform-ops"
  | "procurement"
  | "vendor-portal"
  | "executive"
  | "finance"
  | "security"
  | "support";

export type RoleThemeConfig = {
  variant: RoleShellVariant;
  workspaceLabel: string;
  productName: string;
  accentClass: string;
  sidebarLight: string;
  sidebarDark: string;
  headerDark: string;
  mainDark: string;
  logoClass: string;
};

export const ROLE_THEMES: Record<RoleId, RoleThemeConfig> = {
  super_admin: {
    variant: "platform-ops",
    workspaceLabel: "SaaS Operations Center",
    productName: "VertexLink Cloud",
    accentClass: "bg-emerald-400 text-slate-950",
    sidebarLight: "bg-background border-border",
    sidebarDark:
      "bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_32%),linear-gradient(180deg,#050816,#0a1020_48%,#050816)] text-slate-100 border-white/10",
    headerDark: "border-emerald-400/10 bg-slate-950/78 text-slate-100",
    mainDark: "text-slate-100",
    logoClass: "bg-emerald-400 text-slate-950 shadow-emerald-500/20",
  },
  platform_admin: {
    variant: "platform-ops",
    workspaceLabel: "Platform Control Tower",
    productName: "VertexLink Cloud",
    accentClass: "bg-emerald-400 text-slate-950",
    sidebarLight: "bg-background border-border",
    sidebarDark:
      "bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_32%),linear-gradient(180deg,#050816,#0a1020_48%,#050816)] text-slate-100 border-white/10",
    headerDark: "border-emerald-400/10 bg-slate-950/78 text-slate-100",
    mainDark: "text-slate-100",
    logoClass: "bg-emerald-400 text-slate-950 shadow-emerald-500/20",
  },
  client_admin: {
    variant: "procurement",
    workspaceLabel: "Procurement Command Center",
    productName: "VertexLink Procurement",
    accentClass: "bg-primary text-primary-foreground",
    sidebarLight: "bg-white border-slate-200 text-slate-900",
    sidebarDark: "bg-slate-900 border-white/10 text-slate-100",
    headerDark: "border-border/80 bg-background/80",
    mainDark: "text-foreground",
    logoClass: "bg-blue-600 text-white shadow-blue-600/20",
  },
  procurement_admin: {
    variant: "procurement",
    workspaceLabel: "Enterprise Procurement Workspace",
    productName: "VertexLink Sourcing",
    accentClass: "bg-blue-600 text-white",
    sidebarLight: "bg-white border-slate-200 text-slate-900",
    sidebarDark: "bg-[#0f172a] border-white/10 text-slate-100",
    headerDark: "border-blue-500/10 bg-slate-950/80 text-slate-100",
    mainDark: "text-foreground",
    logoClass: "bg-blue-600 text-white shadow-blue-600/20",
  },
  vendor_user: {
    variant: "vendor-portal",
    workspaceLabel: "Supplier Self-Service",
    productName: "VertexLink Vendor Portal",
    accentClass: "bg-teal-600 text-white",
    sidebarLight: "bg-white border-slate-200",
    sidebarDark: "bg-slate-900 border-white/10",
    headerDark: "border-border/80 bg-background/90",
    mainDark: "text-foreground",
    logoClass: "bg-teal-600 text-white",
  },
  viewer: {
    variant: "executive",
    workspaceLabel: "Executive Intelligence",
    productName: "VertexLink Insights",
    accentClass: "bg-slate-800 text-white",
    sidebarLight: "bg-slate-50 border-slate-200",
    sidebarDark: "bg-slate-950 border-white/10 text-slate-100",
    headerDark: "border-slate-700/50 bg-slate-950/90 text-slate-100",
    mainDark: "text-slate-100",
    logoClass: "bg-slate-700 text-white",
  },
  finance_admin: {
    variant: "finance",
    workspaceLabel: "Finance & Revenue Control",
    productName: "VertexLink Finance",
    accentClass: "bg-emerald-600 text-white",
    sidebarLight: "bg-emerald-50/80 border-emerald-100 text-slate-900",
    sidebarDark: "bg-[#042f2e] border-emerald-500/20 text-emerald-50",
    headerDark: "border-emerald-500/15 bg-emerald-950/85 text-emerald-50",
    mainDark: "text-foreground",
    logoClass: "bg-emerald-600 text-white shadow-emerald-600/25",
  },
  security_admin: {
    variant: "security",
    workspaceLabel: "Cyber Defense Command",
    productName: "VertexLink Security",
    accentClass: "bg-amber-500 text-slate-950",
    sidebarLight: "bg-slate-900 border-amber-500/20 text-slate-100",
    sidebarDark:
      "bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_40%),linear-gradient(180deg,#0c0a09,#1c1917)] text-amber-50 border-amber-500/15",
    headerDark: "border-amber-500/20 bg-stone-950/90 text-amber-50",
    mainDark: "text-amber-50",
    logoClass: "bg-amber-500 text-stone-950 shadow-amber-500/30",
  },
  support_agent: {
    variant: "support",
    workspaceLabel: "Customer Operations Hub",
    productName: "VertexLink Support",
    accentClass: "bg-violet-600 text-white",
    sidebarLight: "bg-violet-50/90 border-violet-100 text-slate-900",
    sidebarDark: "bg-[#1e1b4b] border-violet-500/20 text-violet-50",
    headerDark: "border-violet-500/15 bg-indigo-950/85 text-violet-50",
    mainDark: "text-foreground",
    logoClass: "bg-violet-600 text-white shadow-violet-600/25",
  },
};

export function getRoleTheme(role: RoleId) {
  return ROLE_THEMES[role] ?? ROLE_THEMES.client_admin;
}

export function isOpsRole(role: RoleId) {
  return role === "super_admin" || role === "platform_admin";
}

export function prefersDarkShell(role: RoleId, resolved: "light" | "dark") {
  return resolved === "dark";
}
