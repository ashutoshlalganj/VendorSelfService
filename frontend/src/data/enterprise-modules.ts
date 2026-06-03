export type EnterpriseDomain = "platform" | "security" | "infrastructure" | "ai";

export type EnterpriseAction = {
  label: string;
  kind: "drawer" | "modal" | "toast" | "navigate";
  href?: string;
};

export type EnterpriseRecord = {
  id: string;
  name: string;
  owner: string;
  status: string;
  risk: "Low" | "Medium" | "High" | "Critical";
  metric: string;
  updated: string;
  href?: string;
};

export type EnterpriseModule = {
  domain: EnterpriseDomain;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  primary: string;
  secondary: string;
  accent: string;
  kpis: Array<{ label: string; value: string; delta: string; detail: string }>;
  tabs: Array<{ value: string; label: string }>;
  chart: Array<{ label: string; a: number; b: number; c: number }>;
  records: EnterpriseRecord[];
  insights: string[];
  actions: EnterpriseAction[];
};

const tenants: EnterpriseRecord[] = [
  { id: "acme", name: "Acme Global Procurement", owner: "Priya Desai", status: "Healthy", risk: "Low", metric: "$42K AI spend", updated: "4 min", href: "/platform/tenants/acme" },
  { id: "helio", name: "HelioGrid Energy", owner: "Marta Silva", status: "Degraded", risk: "High", metric: "EU-West latency", updated: "9 min", href: "/platform/tenants/helio" },
  { id: "nakamura", name: "Nakamura Manufacturing", owner: "Kenji Ito", status: "Watch", risk: "Medium", metric: "91 health", updated: "18 min", href: "/platform/tenants/nakamura" },
  { id: "crescent", name: "Crescent Retail Group", owner: "Aisha Rahman", status: "Healthy", risk: "Low", metric: "97 health", updated: "31 min", href: "/platform/tenants/crescent" },
];

const aiIncidents: EnterpriseRecord[] = [
  { id: "ai-901", name: "Prompt injection cluster", owner: "AI Safety", status: "Investigating", risk: "Critical", metric: "42 attempts", updated: "3 min", href: "/ai/incidents/ai-901" },
  { id: "ai-884", name: "Low confidence sanctions match", owner: "Model Ops", status: "Review", risk: "High", metric: "0.61 confidence", updated: "14 min", href: "/ai/incidents/ai-884" },
  { id: "ai-872", name: "Expensive summarization loop", owner: "FinOps", status: "Optimizing", risk: "Medium", metric: "$12K exposure", updated: "46 min", href: "/ai/incidents/ai-872" },
];

const recordNames = [
  "North America production cluster",
  "EU supplier identity sync",
  "APAC payment verification bridge",
  "Global AI evidence store",
  "Webhook delivery mesh",
  "Tenant billing reconciliation",
  "Sanctions screening worker",
  "Contract OCR pipeline",
  "RFx evaluation engine",
  "Spend cube materializer",
  "Session geo-fencing service",
  "Model inference gateway",
  "Invoice matching worker",
  "ESG disclosure indexer",
  "Bank token validation bridge",
  "Catalog sync orchestrator",
  "Deployment canary controller",
  "Threat intel enrichment",
  "Prompt safety evaluator",
  "Audit event archiver",
  "Multi-tenant cache shard",
  "Regional failover router",
  "Vendor score batch job",
  "Contract obligation tracker",
];

const moduleRecords = (prefix: string, hrefPrefix?: string): EnterpriseRecord[] =>
  recordNames.map((name, i) => ({
    id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
    name,
    owner: ["SRE Ops", "Identity Ops", "Integration Ops", "Data Platform", "FinOps", "AI Safety"][i % 6],
    status: i % 5 === 2 ? "Degraded" : i % 4 === 1 ? "Watch" : "Healthy",
    risk: (["Low", "Medium", "High", "Critical"] as const)[i % 4],
    metric: ["99.99 SLA", "312 ms p95", "17 retries", "8.4 TB", "$42K/day", "0.91 conf"][i % 6],
    updated: `${2 + i * 3} min`,
    href: hrefPrefix ? `${hrefPrefix}/${prefix}-${String(i + 1).padStart(3, "0")}` : undefined,
  }));

const baseChart = [
  { label: "Mon", a: 42, b: 31, c: 88 },
  { label: "Tue", a: 56, b: 37, c: 91 },
  { label: "Wed", a: 49, b: 42, c: 86 },
  { label: "Thu", a: 63, b: 39, c: 93 },
  { label: "Fri", a: 71, b: 47, c: 90 },
  { label: "Sat", a: 68, b: 44, c: 95 },
];

const makeEnterpriseModule = (
  domain: EnterpriseDomain,
  slug: string,
  title: string,
  description: string,
  overrides: Partial<EnterpriseModule> = {},
): EnterpriseModule => ({
  domain,
  slug,
  title,
  eyebrow: `${domain.toUpperCase()} CONTROL`,
  description,
  primary: "Create workflow",
  secondary: "Export evidence",
  accent: "Open analytics",
  kpis: [
    { label: "Health score", value: "94", delta: "+3", detail: "Weighted by incidents, latency, spend, and governance posture." },
    { label: "Open items", value: "17", delta: "-4", detail: "Items currently routed through operational workflows." },
    { label: "AI confidence", value: "0.91", delta: "+0.04", detail: "Role-aware AI confidence for this module." },
    { label: "Audit readiness", value: "98%", delta: "OK", detail: "Evidence packets and immutable events available for export." },
  ],
  tabs: [
    { value: "overview", label: "Overview" },
    { value: "workflows", label: "Workflows" },
    { value: "analytics", label: "Analytics" },
    { value: "audit", label: "Audit trail" },
  ],
  chart: baseChart,
  records: moduleRecords(slug),
  insights: [
    "AI recommends prioritizing degraded integrations before the next SLA checkpoint.",
    "Policy simulation found one workflow that requires dual-control approval.",
    "Export package is complete and includes actor trace, timestamps, and evidence IDs.",
  ],
  actions: [
    { label: "Create workflow", kind: "modal" },
    { label: "Export evidence", kind: "toast" },
    { label: "Open analytics", kind: "drawer" },
  ],
  ...overrides,
});

export const enterpriseModules: EnterpriseModule[] = [
  makeEnterpriseModule("platform", "dashboard", "Global Platform Dashboard", "Revenue, tenant growth, AI usage, infrastructure health, SLA charts, global activity, and governance alerts.", {
    primary: "Open incident",
    secondary: "Generate board pack",
    accent: "Drill into SLA",
    records: moduleRecords("platform"),
  }),
  makeEnterpriseModule("platform", "tenants", "Tenant Management", "Enterprise tenant grid with AI risk flags, subscription analytics, tenant health scoring, and tenant 360 access.", {
    primary: "Create tenant",
    secondary: "Bulk feature rollout",
    accent: "Tenant risk model",
    records: tenants,
  }),
  makeEnterpriseModule("platform", "workspaces", "Workspace Management", "Workspace cards, active sessions, region distribution, tenant usage, AI activity, and operational ownership.", {
    primary: "Provision workspace",
    secondary: "Rebalance region",
    accent: "Session heatmap",
  }),
  makeEnterpriseModule("platform", "plans", "Subscription Plans", "Pricing matrix, tenant subscriptions, AI feature tiers, custom quotes, and upgrade workflows.", {
    primary: "Upgrade plan",
    secondary: "Custom quote",
    accent: "Enable AI pack",
  }),
  makeEnterpriseModule("platform", "billing", "Billing & Revenue", "MRR analytics, failed payments, gateways, invoice operations, and revenue forecast drilldowns.", {
    primary: "Retry payments",
    secondary: "Export invoices",
    accent: "Revenue forecast",
  }),
  makeEnterpriseModule("platform", "usage", "Usage Analytics", "AI token usage, API usage, infrastructure load, storage growth, and request latency by tenant.", {
    primary: "Set quota",
    secondary: "Export usage",
    accent: "Latency drilldown",
  }),
  makeEnterpriseModule("platform", "api", "API Management", "API keys, webhooks, usage monitoring, traffic, rate limits, failed requests, and logs.", {
    primary: "Create key",
    secondary: "Rotate token",
    accent: "View logs",
  }),
  makeEnterpriseModule("platform", "models", "AI Model Control", "Model registry, active models, prompt safety, confidence, hallucination tracking, and AI health.", {
    primary: "Configure model",
    secondary: "Run eval",
    accent: "Safety report",
  }),
  makeEnterpriseModule("platform", "flags", "Feature Flags", "Rollout percentages, tenant targeting, beta testing, release controls, and live flag toggles.", {
    primary: "Create flag",
    secondary: "Pause rollout",
    accent: "Target tenants",
  }),
  makeEnterpriseModule("platform", "notifications", "Global Notifications", "Incident alerts, AI alerts, deployment warnings, billing events, and audit alerts.", {
    primary: "Broadcast alert",
    secondary: "Acknowledge all",
    accent: "Notification rules",
  }),
  makeEnterpriseModule("security", "rbac", "Global RBAC", "Roles matrix, permissions editor, access simulator, policy inheritance, and access preview.", {
    primary: "Simulate access",
    secondary: "Export matrix",
    accent: "Permission editor",
  }),
  makeEnterpriseModule("security", "audit", "Audit Logs", "Enterprise activity timeline, filtering, export, actor tracing, and compliance evidence.", {
    primary: "Trace actor",
    secondary: "Export audit",
    accent: "Evidence drawer",
  }),
  makeEnterpriseModule("security", "center", "Security Center", "Threat intelligence, suspicious sessions, MFA coverage, risky behavior, and security score.", {
    primary: "Open threat case",
    secondary: "Force MFA review",
    accent: "Security score",
  }),
  makeEnterpriseModule("security", "sso", "SSO/SAML", "Identity providers, SAML configuration, SCIM sync, login analytics, and failed auth logs.", {
    primary: "Add IdP",
    secondary: "Test SAML",
    accent: "SCIM logs",
  }),
  makeEnterpriseModule("security", "threats", "Threat Detection", "Attack heatmaps, anomaly detection, AI threat scoring, suspicious API calls, and incident detail.", {
    primary: "Open incident",
    secondary: "Block source",
    accent: "Threat heatmap",
  }),
  makeEnterpriseModule("security", "sessions", "Session Monitoring", "Live sessions, devices, geo tracking, suspicious activity, termination, and force logout.", {
    primary: "Terminate session",
    secondary: "Force logout",
    accent: "Geo trace",
  }),
  makeEnterpriseModule("security", "policies", "Access Policies", "IP policies, geo restrictions, conditional access, approval chains, and preview.", {
    primary: "Create policy",
    secondary: "Test policy",
    accent: "Approval chain",
  }),
  makeEnterpriseModule("infrastructure", "health", "System Health", "Service uptime, dependency health, regional availability, saturation, and incident correlation."),
  makeEnterpriseModule("infrastructure", "queues", "Queue Monitoring", "Queue depth, retry rates, dead-letter events, backlog aging, and worker saturation."),
  makeEnterpriseModule("infrastructure", "deployments", "Deployment Status", "Release trains, canary progress, rollback risk, build metadata, and deployment logs."),
  makeEnterpriseModule("infrastructure", "webhooks", "Webhook Logs", "Webhook deliveries, failures, replay workflows, signing status, and endpoint health."),
  makeEnterpriseModule("infrastructure", "jobs", "Background Jobs", "Job execution, scheduled tasks, retries, worker pools, and error traces."),
  makeEnterpriseModule("infrastructure", "pipelines", "Data Pipelines", "ETL runs, freshness checks, schema drift, lineage, and data quality scoring."),
  makeEnterpriseModule("infrastructure", "storage", "Storage Analytics", "Storage growth, retention, tenant allocation, archive policy, and evidence volume."),
  makeEnterpriseModule("ai", "usage", "AI Usage Analytics", "Token analytics, tenant AI spend, model utilization, AI request trends, and cost governance.", { records: moduleRecords("ai-usage") }),
  makeEnterpriseModule("ai", "prompts", "Prompt Monitoring", "Risky prompts, injection attempts, unsafe queries, moderation, and prompt lineage.", { records: aiIncidents }),
  makeEnterpriseModule("ai", "explainability", "AI Explainability", "Decision confidence, explainability reports, reasoning chains, and evidence trails.", { primary: "Generate report" }),
  makeEnterpriseModule("ai", "costs", "AI Cost Tracking", "Token costs, caching savings, expensive tenants, and optimization recommendations.", { primary: "Apply optimization" }),
  makeEnterpriseModule("ai", "confidence", "AI Confidence Reports", "Confidence drift, low-confidence models, anomaly scoring, and model quality alerts.", { primary: "Run confidence eval" }),
  makeEnterpriseModule("ai", "incidents", "AI Incident Logs", "Hallucination reports, moderation failures, prompt injection logs, and AI incident timelines.", {
    primary: "Create incident",
    secondary: "Export timeline",
    accent: "Incident analytics",
    records: aiIncidents,
  }),
];

export function getEnterpriseModule(domain: EnterpriseDomain, slug: string) {
  return enterpriseModules.find((m) => m.domain === domain && m.slug === slug);
}

export function getTenant(id: string) {
  return tenants.find((t) => t.id === id) ?? tenants[0];
}

export function getAiIncident(id: string) {
  return aiIncidents.find((i) => i.id === id) ?? aiIncidents[0];
}
