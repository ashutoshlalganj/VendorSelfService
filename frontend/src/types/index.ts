export type RoleId =
  | "super_admin"
  | "client_admin"
  | "vendor_user"
  | "viewer"
  | "platform_admin"
  | "procurement_admin"
  | "finance_admin"
  | "security_admin"
  | "support_agent";

export type Permission =
  | "platform.view"
  | "tenants.manage"












  | "vendors.view"
  | "vendors.create"
  | "vendors.edit"
  | "vendors.delete"
  | "vendors.export"
  | "onboarding.manage"
  | "verification.review"
  | "verification.view"
  | "risk.view"
  | "risk.simulate"
  | "contracts.view"
  | "contracts.edit"
  | "contracts.export"
  | "rfx.manage"
  | "spend.view"
  | "spend.export"
  | "compliance.view"
  | "analytics.view"
  | "ai.workflows.view"
  | "ai.workflows.manage"
  | "settings.manage"
  | "vendor_portal.access"
  | "vendor_portal.invoices"
  | "vendor_portal.rfx"
  | "master_data.view"
  | "master_data.edit"
  | "performance.view"
  | "catalog.view"
  | "catalog.edit"
  | "operations.view"
  | "notifications.view";

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleId;
  avatarUrl?: string;
  tenantId: string;
  tenantName: string;
}

export type AiWorkflowStatus = "pending" | "in_progress" | "review" | "resolved";

export interface AiWorkflowTask {
  id: string;
  title: string;
  domain: string;
  owner: string;
  due: string;
  status: AiWorkflowStatus;
  score: number;
  route: string;
  role: RoleId | "all";
}

export interface AiWorkflowAlert {
  id: string;
  title: string;
  category: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  impactedArea: string;
  assignedTeam: string;
  timestamp: string;
  role: RoleId | "all";
}

export type VendorStatus =
  | "draft"
  | "onboarding"
  | "verification"
  | "active"
  | "suspended"
  | "offboarded";

export interface Vendor {
  id: string;
  name: string;
  legalName: string;
  country: string;
  category: string;
  status: VendorStatus;
  riskScore: number;
  spendYtd: number;
  contracts: number;
  lastActivity: string;
  segment: "strategic" | "preferred" | "standard" | "watchlist";
  taxId: string;
}

export interface ActivityItem {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  actor: string;
  at: string;
  type: "note" | "system" | "approval" | "document";
}

export interface Contract {
  id: string;
  title: string;
  vendorId: string;
  vendorName: string;
  value: number;
  currency: string;
  startDate: string;
  endDate: string;
  status: "draft" | "review" | "active" | "expiring" | "terminated";
  owner: string;
}

export interface Rfx {
  id: string;
  title: string;
  type: "RFI" | "RFP" | "RFQ" | "Auction";
  status: "draft" | "published" | "evaluation" | "awarded" | "closed";
  dueDate: string;
  responses: number;
  budget: number;
  owner: string;
}

export interface VerificationCase {
  id: string;
  vendorId: string;
  vendorName: string;
  stage: "kyc" | "sanctions" | "bank" | "fraud" | "ai_review";
  priority: "low" | "medium" | "high";
  slaHoursLeft: number;
  assignee?: string;
  status: "queued" | "in_review" | "escalated" | "approved" | "rejected";
  fraudFlags?: string[];
  ocrSnippet?: string;
}

export interface VendorContact {
  id: string;
  vendorId: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  primary: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
  href?: string;
}
