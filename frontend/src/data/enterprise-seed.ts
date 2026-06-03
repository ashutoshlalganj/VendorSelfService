/** Rich operational seed data for enterprise dashboards (frontend-only). */

export const financeRevenueSeries = [
  { month: "Jan", mrr: 9.8, expansion: 1.2, churn: 0.4 },
  { month: "Feb", mrr: 10.4, expansion: 1.4, churn: 0.3 },
  { month: "Mar", mrr: 11.1, expansion: 1.1, churn: 0.5 },
  { month: "Apr", mrr: 12.6, expansion: 1.8, churn: 0.2 },
  { month: "May", mrr: 13.8, expansion: 2.0, churn: 0.3 },
  { month: "Jun", mrr: 15.2, expansion: 2.4, churn: 0.2 },
];

export const financeSubscriptions = [
  { tier: "Enterprise Plus", tenants: 31, share: 42, arr: 6840000 },
  { tier: "Enterprise", tenants: 48, share: 34, arr: 4120000 },
  { tier: "Growth", tenants: 69, share: 24, arr: 1840000 },
];

export const financeInvoices = [
  { id: "INV-90412", vendor: "Helio Logistics Group", amount: 2180000, status: "Hold", due: "Jun 4" },
  { id: "INV-90388", vendor: "Quantum Chipworks", amount: 7660000, status: "Matched", due: "Jun 12" },
  { id: "INV-90341", vendor: "Northwind Energy Partners", amount: 1420000, status: "Approved", due: "Jun 18" },
  { id: "INV-90290", vendor: "Vertex Packaging Co.", amount: 640000, status: "Overdue", due: "May 28" },
  { id: "INV-90211", vendor: "Evergreen Facilities", amount: 870000, status: "Paid", due: "May 15" },
  { id: "INV-90177", vendor: "Acme Industrial Systems", amount: 4280000, status: "Matched", due: "Jun 22" },
  { id: "INV-90102", vendor: "Pacific Rail Consortium", amount: 1920000, status: "Dispute", due: "Jun 8" },
  { id: "INV-90044", vendor: "Sterling MedSupply", amount: 310000, status: "Approved", due: "Jun 30" },
];

export const threatHeatmap = [
  { frequency: 12, severity: 78, volume: 120, label: "API abuse" },
  { frequency: 34, severity: 62, volume: 280, label: "Credential stuffing" },
  { frequency: 8, severity: 91, volume: 90, label: "Prompt injection" },
  { frequency: 22, severity: 44, volume: 200, label: "Geo anomaly" },
  { frequency: 41, severity: 55, volume: 340, label: "Webhook replay" },
  { frequency: 18, severity: 83, volume: 160, label: "Privilege escalation" },
];

export const securityIncidents = [
  { id: "SEC-4412", title: "Impossible travel login cluster", severity: "Critical", owner: "SOC East" },
  { id: "SEC-4401", title: "Elevated API key usage APAC", severity: "High", owner: "Identity Ops" },
  { id: "SEC-4388", title: "SAML metadata drift detected", severity: "Medium", owner: "IAM Engineering" },
  { id: "SEC-4372", title: "Repeated MFA bypass attempts", severity: "High", owner: "SOC West" },
  { id: "SEC-4355", title: "Dormant admin reactivation", severity: "Medium", owner: "GRC" },
  { id: "SEC-4340", title: "Webhook signature mismatch burst", severity: "Low", owner: "Platform Sec" },
];

export const securitySessions = [
  { id: "sess-991", user: "vendor@northwind.com", device: "Chrome / macOS", location: "Milan, IT", risk: "Low", lastActive: "2m ago" },
  { id: "sess-988", user: "admin@acme.com", device: "Edge / Windows", location: "Singapore", risk: "High", lastActive: "Live" },
  { id: "sess-984", user: "platform@acme.com", device: "Firefox / Linux", location: "Frankfurt, DE", risk: "Medium", lastActive: "8m ago" },
  { id: "sess-981", user: "viewer@acme.com", device: "Safari / iOS", location: "Austin, US", risk: "Low", lastActive: "14m ago" },
  { id: "sess-977", user: "procurement@acme.com", device: "Chrome / Windows", location: "Lagos, NG", risk: "High", lastActive: "Live" },
];

export const supportSlaSeries = [
  { week: "W1", frt: 94, resolution: 91 },
  { week: "W2", frt: 95, resolution: 93 },
  { week: "W3", frt: 96, resolution: 94 },
  { week: "W4", frt: 97, resolution: 96 },
  { week: "W5", frt: 96, resolution: 95 },
  { week: "W6", frt: 98, resolution: 97 },
];

export const supportCases = [
  { id: "CASE-8821", title: "Invoice tax mismatch", vendor: "Northwind Energy", priority: "P1", sla: "01:14", progress: 72, href: "/verification" },
  { id: "CASE-8814", title: "Onboarding doc OCR failure", vendor: "Helio Logistics", priority: "P1", sla: "02:40", progress: 58, href: "/onboarding" },
  { id: "CASE-8799", title: "RFx access locked", vendor: "Vertex Packaging", priority: "P2", sla: "06:20", progress: 84, href: "/rfx" },
  { id: "CASE-8788", title: "Contract clause question", vendor: "Acme Industrial", priority: "P2", sla: "08:00", progress: 41, href: "/contracts" },
  { id: "CASE-8771", title: "Portal SSO redirect loop", vendor: "Quantum Chipworks", priority: "P1", sla: "00:52", progress: 33, href: "/vendors" },
  { id: "CASE-8755", title: "Payment status inquiry", vendor: "Evergreen Facilities", priority: "P3", sla: "1d", progress: 90, href: "/vendors" },
];

export const executiveSpendTrend = [
  { m: "Jan", spend: 31, risk: 28, compliance: 82 },
  { m: "Feb", spend: 34, risk: 29, compliance: 83 },
  { m: "Mar", spend: 37, risk: 31, compliance: 85 },
  { m: "Apr", spend: 41, risk: 30, compliance: 86 },
  { m: "May", spend: 43, risk: 27, compliance: 88 },
  { m: "Jun", spend: 46, risk: 25, compliance: 90 },
];

export const executiveSpendByRegion = [
  { region: "North America", spend: 284, suppliers: 412 },
  { region: "EMEA", spend: 198, suppliers: 318 },
  { region: "APAC", spend: 142, suppliers: 276 },
  { region: "LATAM", spend: 48, suppliers: 94 },
  { region: "MEA", spend: 32, suppliers: 68 },
];

export const executiveKpis = [
  { label: "Composite health", value: "92/100", delta: "+3 pts", href: "/dashboard" },
  { label: "Managed spend", value: "$684M", delta: "+8.4% YTD", href: "/spend" },
  { label: "Portfolio risk", value: "25", delta: "-4 pts", href: "/risk" },
  { label: "Vendor SLA", value: "88%", delta: "+2 pts", href: "/vendors" },
  { label: "Compliance", value: "91%", delta: "+4 pts", href: "/compliance" },
  { label: "AI alerts", value: "5", delta: "2 critical", href: "/notifications" },
];

export const executiveBriefings = [
  "Portfolio risk improved after ESG evidence completion in manufacturing; logistics dependency remains a board-watch item in EMEA.",
  "Twelve contracts expire within 90 days totaling $72M — renewal owners assigned, no legal holds on strategic suppliers.",
  "AI flagged $1.7M facilities tail-spend leakage; sourcing recommends catalog consolidation in Q3.",
];

export const executiveApprovals = [
  { id: "APR-8821", title: "Strategic tier uplift — Zenith Components", owner: "CFO Office", value: "$5.6M", due: "2d", priority: "High", href: "/vendors" },
  { id: "APR-8810", title: "RFx award recommendation RFQ-8112", owner: "CPO", value: "$9.4M", due: "4d", priority: "Medium", href: "/rfx" },
  { id: "APR-8799", title: "Risk exception — Quantum Chipworks", owner: "CRO", value: "$76.6M", due: "1d", priority: "Critical", href: "/risk" },
  { id: "APR-8788", title: "Contract renewal MSA-4821", owner: "Legal", value: "$68.4M", due: "6d", priority: "Medium", href: "/contracts" },
  { id: "APR-8771", title: "ESG disclosure gap closure", owner: "CSO", value: "$128M exp.", due: "3d", priority: "High", href: "/compliance" },
  { id: "APR-8755", title: "Spend cube export — Q2 board", owner: "FP&A", value: "—", due: "Today", priority: "Low", href: "/spend" },
];

export const auditLogEntries = [
  { id: "AUD-99102", actor: "Priya Desai", action: "Approved vendor tier change", resource: "Zenith Components", at: "2 min ago", severity: "Info" },
  { id: "AUD-99088", actor: "system", action: "Sanctions screening batch completed", resource: "EU-West queue", at: "14 min ago", severity: "Info" },
  { id: "AUD-99041", actor: "Nora Singh", action: "Policy simulation exported", resource: "Access Policies", at: "28 min ago", severity: "Info" },
  { id: "AUD-98992", actor: "Jordan Blake", action: "Feature flag toggled", resource: "Beta RFx scoring", at: "1 hr ago", severity: "Warning" },
  { id: "AUD-98901", actor: "Marcus Chen", action: "Exported spend cube", resource: "Q2 board pack", at: "2 hr ago", severity: "Info" },
  { id: "AUD-98844", actor: "Elena Rossi", action: "Uploaded compliance evidence", resource: "Insurance COI", at: "3 hr ago", severity: "Info" },
  { id: "AUD-98712", actor: "system", action: "Webhook delivery failed", resource: "Bank bridge EU", at: "4 hr ago", severity: "Error" },
  { id: "AUD-98601", actor: "Avery Park", action: "Tenant health degraded", resource: "HelioGrid Energy", at: "5 hr ago", severity: "Warning" },
];

export const deploymentLogs = [
  { id: "DEP-4421", service: "api-gateway", version: "v2.14.8", region: "us-east-1", status: "Succeeded", duration: "4m 12s", at: "12 min ago" },
  { id: "DEP-4418", service: "ai-inference", version: "v1.9.2", region: "eu-west-2", status: "Rolling", duration: "—", at: "Live" },
  { id: "DEP-4410", service: "worker-sanctions", version: "v3.2.1", region: "ap-southeast-1", status: "Succeeded", duration: "6m 44s", at: "38 min ago" },
  { id: "DEP-4402", service: "webhook-mesh", version: "v2.0.0", region: "global", status: "Failed", duration: "1m 02s", at: "1 hr ago" },
  { id: "DEP-4395", service: "spend-cube", version: "v4.1.0", region: "us-west-2", status: "Succeeded", duration: "9m 18s", at: "2 hr ago" },
];

export const aiTokenSeries = [
  { day: "Mon", tokens: 8.2, cost: 42, hallucination: 0.02 },
  { day: "Tue", tokens: 9.1, cost: 48, hallucination: 0.018 },
  { day: "Wed", tokens: 10.4, cost: 52, hallucination: 0.022 },
  { day: "Thu", tokens: 11.2, cost: 58, hallucination: 0.015 },
  { day: "Fri", tokens: 12.8, cost: 64, hallucination: 0.012 },
  { day: "Sat", tokens: 7.4, cost: 38, hallucination: 0.01 },
  { day: "Sun", tokens: 6.9, cost: 35, hallucination: 0.009 },
];

export const workflowApprovals = [
  { id: "WF-2201", type: "Onboarding", subject: "BlueRiver Packaging", stage: "Sanctions", assignee: "Risk Ops", sla: "04:20", status: "In review" },
  { id: "WF-2198", type: "Contract", subject: "MSA-4821 renewal", stage: "Legal", assignee: "Legal West", sla: "1d", status: "Pending" },
  { id: "WF-2190", type: "RFx", subject: "RFQ-8112 award", stage: "Commercial", assignee: "Sourcing APAC", sla: "2d", status: "Escalated" },
  { id: "WF-2184", type: "Invoice", subject: "INV-90290 dispute", stage: "Finance", assignee: "AP Team", sla: "6h", status: "In review" },
  { id: "WF-2177", type: "Verification", subject: "Helio beneficial ownership", stage: "KYC", assignee: "A. Novak", sla: "01:12", status: "Critical" },
];

export const infrastructureNodes = [
  { id: "node-us-1", name: "us-east-prod-a", cpu: 62, memory: 71, status: "Healthy", region: "US East" },
  { id: "node-us-2", name: "us-east-prod-b", cpu: 58, memory: 68, status: "Healthy", region: "US East" },
  { id: "node-eu-1", name: "eu-west-core", cpu: 78, memory: 82, status: "Degraded", region: "EU West" },
  { id: "node-ap-1", name: "ap-southeast-edge", cpu: 44, memory: 52, status: "Healthy", region: "APAC" },
  { id: "node-ap-2", name: "ap-southeast-ai", cpu: 91, memory: 88, status: "Hot", region: "APAC" },
  { id: "node-sa-1", name: "sa-east-batch", cpu: 33, memory: 41, status: "Healthy", region: "LATAM" },
];
