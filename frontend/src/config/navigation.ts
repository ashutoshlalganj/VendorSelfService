import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  BadgeDollarSign,
  Bell,
  Bot,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  ClipboardCheck,
  ClipboardList,
  CloudCog,
  Code2,
  CreditCard,
  Database,
  FileCheck2,
  FileClock,
  FileText,
  Flag,
  Gauge,
  Gavel,
  Globe2,
  HandCoins,
  HeartPulse,
  History,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Leaf,
  LifeBuoy,
  LineChart,
  LockKeyhole,
  MessageSquare,
  Network,
  PackageCheck,
  PackageSearch,
  ReceiptText,
  ScrollText,
  Settings,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";
import type { Permission, RoleId } from "@/types";

export type NavItem = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
  permission?: Permission;
  badge?: string;
};

export type NavSection = {
  labelKey: string;
  items: NavItem[];
};

export const superAdminNav: NavSection[] = [
  {
    labelKey: "navSection.platformControl",
    items: [
      { href: "/platform/dashboard", labelKey: "nav.globalDashboard", icon: LayoutDashboard, permission: "platform.view" },
      { href: "/platform/tenants", labelKey: "nav.tenantManagement", icon: Building2, permission: "tenants.manage" },
      { href: "/platform/workspaces", labelKey: "nav.workspaceManagement", icon: BriefcaseBusiness, permission: "platform.view" },
      { href: "/platform/plans", labelKey: "nav.subscriptionPlans", icon: BadgeDollarSign, permission: "platform.view" },
      { href: "/platform/billing", labelKey: "nav.billingRevenue", icon: CreditCard, permission: "platform.view" },
      { href: "/platform/usage", labelKey: "nav.usageAnalytics", icon: ChartNoAxesCombined, permission: "platform.view" },
      { href: "/platform/api", labelKey: "nav.apiManagement", icon: Code2, permission: "platform.view" },
      { href: "/platform/models", labelKey: "nav.aiModelControl", icon: BrainCircuit, permission: "platform.view" },
      { href: "/platform/flags", labelKey: "nav.featureFlags", icon: Flag, permission: "platform.view" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/platform/notifications", labelKey: "nav.globalNotifications", icon: Bell, permission: "notifications.view" },
    ],
  },
  {
    labelKey: "navSection.securityGovernance",
    items: [
      { href: "/security/rbac", labelKey: "nav.globalRbac", icon: UsersRound, permission: "platform.view" },
      { href: "/security/audit", labelKey: "nav.auditLogs", icon: History, permission: "platform.view" },
      { href: "/security/center", labelKey: "nav.securityCenter", icon: ShieldCheck, permission: "platform.view", badge: "9" },
      { href: "/security/sso", labelKey: "nav.ssoSaml", icon: LockKeyhole, permission: "platform.view" },
      { href: "/security/threats", labelKey: "nav.threatDetection", icon: ShieldAlert, permission: "platform.view", badge: "Hot" },
      { href: "/security/sessions", labelKey: "nav.sessionMonitoring", icon: KeyRound, permission: "platform.view" },
      { href: "/security/policies", labelKey: "nav.accessPolicies", icon: SlidersHorizontal, permission: "platform.view" },
    ],
  },
  {
    labelKey: "navSection.infrastructure",
    items: [
      { href: "/infrastructure/health", labelKey: "nav.systemHealth", icon: HeartPulse, permission: "platform.view" },
      { href: "/infrastructure/queues", labelKey: "nav.queueMonitoring", icon: Activity, permission: "platform.view" },
      { href: "/infrastructure/deployments", labelKey: "nav.deploymentStatus", icon: CloudCog, permission: "platform.view" },
      { href: "/infrastructure/webhooks", labelKey: "nav.webhookLogs", icon: Network, permission: "platform.view" },
      { href: "/infrastructure/jobs", labelKey: "nav.backgroundJobs", icon: Workflow, permission: "platform.view" },
      { href: "/infrastructure/pipelines", labelKey: "nav.dataPipelines", icon: Database, permission: "platform.view" },
      { href: "/infrastructure/storage", labelKey: "nav.storageAnalytics", icon: Boxes, permission: "platform.view" },
    ],
  },
  {
    labelKey: "navSection.aiIntelligence",
    items: [
      { href: "/ai/usage", labelKey: "nav.aiUsageAnalytics", icon: Bot, permission: "platform.view" },
      { href: "/ai/prompts", labelKey: "nav.promptMonitoring", icon: ScrollText, permission: "platform.view" },
      { href: "/ai/explainability", labelKey: "nav.aiExplainability", icon: Sparkles, permission: "platform.view" },
      { href: "/ai/costs", labelKey: "nav.aiCostTracking", icon: HandCoins, permission: "platform.view" },
      { href: "/ai/confidence", labelKey: "nav.aiConfidenceReports", icon: Gauge, permission: "platform.view" },
      { href: "/ai/incidents", labelKey: "nav.aiIncidentLogs", icon: AlertTriangle, permission: "platform.view", badge: "2" },
    ],
  },
];

export const clientAdminNav: NavSection[] = [
  {
    labelKey: "navSection.operations",
    items: [
      { href: "/dashboard", labelKey: "nav.commandCenter", icon: LayoutDashboard, permission: "analytics.view" },
      { href: "/notifications", labelKey: "nav.notifications", icon: Bell, permission: "notifications.view", badge: "12" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/vendors", labelKey: "nav.vendors", icon: Building2, permission: "vendors.view" },
      { href: "/vendors?v=360", labelKey: "nav.vendor360", icon: FileCheck2, permission: "vendors.view" },
      { href: "/onboarding", labelKey: "nav.onboarding", icon: ClipboardList, permission: "onboarding.manage" },
      { href: "/verification", labelKey: "nav.verification", icon: ShieldCheck, permission: "verification.view" },
    ],
  },
  {
    labelKey: "navSection.governance",
    items: [
      { href: "/master-data", labelKey: "nav.masterData", icon: Database, permission: "master_data.view" },
      { href: "/risk", labelKey: "nav.riskIntelligence", icon: AlertTriangle, permission: "risk.view", badge: "AI" },
      { href: "/compliance", labelKey: "nav.compliance", icon: Leaf, permission: "compliance.view" },
      { href: "/performance", labelKey: "nav.performance", icon: Gauge, permission: "performance.view" },
    ],
  },
  {
    labelKey: "navSection.commercial",
    items: [
      { href: "/contracts", labelKey: "nav.contracts", icon: FileText, permission: "contracts.view" },
      { href: "/rfx", labelKey: "nav.rfx", icon: Gavel, permission: "rfx.manage" },
      { href: "/spend", labelKey: "nav.spend", icon: LineChart, permission: "spend.view" },
      { href: "/catalog", labelKey: "nav.catalogModule", icon: PackageSearch, permission: "catalog.view" },
    ],
  },
  {
    labelKey: "navSection.administration",
    items: [
      { href: "/settings", labelKey: "nav.workspaceSettings", icon: Settings, permission: "settings.manage" },
      { href: "/settings?view=users", labelKey: "nav.userManagement", icon: UsersRound, permission: "settings.manage" },
      { href: "/settings?view=approvals", labelKey: "nav.approvalPolicies", icon: ClipboardCheck, permission: "settings.manage" },
      { href: "/settings?view=workflows", labelKey: "nav.workflowConfiguration", icon: Workflow, permission: "settings.manage" },
      { href: "/settings?view=ai", labelKey: "nav.aiPreferences", icon: Bot, permission: "settings.manage" },
      { href: "/settings?view=audit", labelKey: "nav.auditLogs", icon: History, permission: "settings.manage" },
    ],
  },
];

export const viewerNav: NavSection[] = [
  {
    labelKey: "navSection.executive",
    items: [
      { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard, permission: "analytics.view" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/spend", labelKey: "nav.reports", icon: ChartNoAxesCombined, permission: "spend.view" },
      { href: "/vendors", labelKey: "nav.vendors", icon: Building2, permission: "vendors.view" },
      { href: "/compliance", labelKey: "nav.compliance", icon: Leaf, permission: "compliance.view" },
      { href: "/contracts", labelKey: "nav.contracts", icon: FileText, permission: "contracts.view" },
      { href: "/notifications", labelKey: "nav.notifications", icon: Bell, permission: "notifications.view" },
    ],
  },
];

export const financeAdminNav: NavSection[] = [
  {
    labelKey: "navSection.commercial",
    items: [
      { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard, permission: "analytics.view" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/spend", labelKey: "nav.reports", icon: ChartNoAxesCombined, permission: "spend.view" },
      { href: "/contracts", labelKey: "nav.contracts", icon: FileText, permission: "contracts.view" },
      { href: "/notifications", labelKey: "nav.notifications", icon: Bell, permission: "notifications.view" },
    ],
  },
];

export const securityAdminNav: NavSection[] = [
  {
    labelKey: "navSection.securityGovernance",
    items: [
      { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard, permission: "analytics.view" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/risk", labelKey: "nav.riskIntelligence", icon: AlertTriangle, permission: "risk.view" },
      { href: "/verification", labelKey: "nav.verification", icon: ShieldCheck, permission: "verification.view" },
      { href: "/compliance", labelKey: "nav.compliance", icon: Leaf, permission: "compliance.view" },
      { href: "/settings?view=audit", labelKey: "nav.auditLogs", icon: History, permission: "settings.manage" },
      { href: "/notifications", labelKey: "nav.notifications", icon: Bell, permission: "notifications.view" },
    ],
  },
];

export const supportAgentNav: NavSection[] = [
  {
    labelKey: "navSection.operations",
    items: [
      { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard, permission: "analytics.view" },
      { href: "/ai/workflows", labelKey: "nav.aiWorkflowHub", icon: Sparkles, permission: "ai.workflows.view" },
      { href: "/vendors", labelKey: "nav.vendors", icon: Building2, permission: "vendors.view" },
      { href: "/verification", labelKey: "nav.verification", icon: ShieldCheck, permission: "verification.view" },
      { href: "/contracts", labelKey: "nav.contracts", icon: FileText, permission: "contracts.view" },
      { href: "/notifications", labelKey: "nav.notifications", icon: Bell, permission: "notifications.view" },
    ],
  },
];

export const vendorNav: NavSection[] = [
  {
    labelKey: "navSection.workspace",
    items: [
      { href: "/vendor/dashboard", labelKey: "nav.vendorDashboard", icon: LayoutDashboard, permission: "vendor_portal.access" },
      { href: "/vendor/dashboard?tasks=1", labelKey: "nav.myTasks", icon: ClipboardCheck, permission: "vendor_portal.access", badge: "7" },
      { href: "/vendor/communications", labelKey: "nav.communications", icon: MessageSquare, permission: "vendor_portal.access" },
      { href: "/vendor/announcements", labelKey: "nav.announcements", icon: Bell, permission: "vendor_portal.access" },
    ],
  },
  {
    labelKey: "navSection.procurement",
    items: [
      { href: "/vendor/rfx", labelKey: "nav.rfxInvitations", icon: Gavel, permission: "vendor_portal.rfx", badge: "3" },
      { href: "/vendor/bids", labelKey: "nav.bids", icon: Inbox, permission: "vendor_portal.rfx" },
      { href: "/vendor/po", labelKey: "nav.po", icon: ClipboardList, permission: "vendor_portal.access" },
      { href: "/vendor/catalog", labelKey: "nav.catalog", icon: PackageSearch, permission: "vendor_portal.access" },
      { href: "/vendor/asn", labelKey: "nav.asn", icon: PackageCheck, permission: "vendor_portal.access" },
    ],
  },
  {
    labelKey: "navSection.finance",
    items: [
      { href: "/vendor/invoices", labelKey: "nav.invoices", icon: ReceiptText, permission: "vendor_portal.invoices", badge: "4" },
      { href: "/vendor/payments", labelKey: "nav.payments", icon: CreditCard, permission: "vendor_portal.invoices" },
      { href: "/vendor/profile?tax=1", labelKey: "nav.taxDocuments", icon: FileClock, permission: "vendor_portal.access" },
      { href: "/vendor/disputes", labelKey: "nav.disputes", icon: AlertTriangle, permission: "vendor_portal.access" },
    ],
  },
  {
    labelKey: "navSection.compliancePortal",
    items: [
      { href: "/vendor/compliance", labelKey: "nav.compliance", icon: Leaf, permission: "vendor_portal.access" },
      { href: "/vendor/compliance?certificates=1", labelKey: "nav.certificates", icon: FileCheck2, permission: "vendor_portal.access" },
      { href: "/vendor/compliance?documents=1", labelKey: "nav.documentUploads", icon: FileText, permission: "vendor_portal.access" },
      { href: "/vendor/surveys", labelKey: "nav.auditRequests", icon: ShieldCheck, permission: "vendor_portal.access" },
    ],
  },
  {
    labelKey: "navSection.accountSupport",
    items: [
      { href: "/vendor/profile", labelKey: "nav.companyProfile", icon: Building2, permission: "vendor_portal.access" },
      { href: "/vendor/profile?team=1", labelKey: "nav.teamMembers", icon: UsersRound, permission: "vendor_portal.access" },
      { href: "/vendor/profile?security=1", labelKey: "nav.securitySettings", icon: LockKeyhole, permission: "vendor_portal.access" },
      { href: "/vendor/profile?api=1", labelKey: "nav.apiAccess", icon: Code2, permission: "vendor_portal.access" },
      { href: "/vendor/support", labelKey: "nav.support", icon: LifeBuoy, permission: "vendor_portal.access" },
      { href: "/vendor/training", labelKey: "nav.training", icon: Globe2, permission: "vendor_portal.access" },
    ],
  },
];

export function getRoleNavigation(role: RoleId): NavSection[] {
  if (role === "super_admin" || role === "platform_admin") return superAdminNav;
  if (role === "viewer") return viewerNav;
  if (role === "vendor_user") return vendorNav;
  if (role === "finance_admin") return financeAdminNav;
  if (role === "security_admin") return securityAdminNav;
  if (role === "support_agent") return supportAgentNav;
  if (role === "procurement_admin" || role === "client_admin") return clientAdminNav;
  return clientAdminNav;
}
