import type { EnterpriseRecord } from "@/data/enterprise-modules";

export const regionStatuses = [
  { region: "North America", uptime: "99.994%", tenants: 58, status: "Healthy" },
  { region: "EMEA", uptime: "99.981%", tenants: 43, status: "Watch" },
  { region: "APAC", uptime: "99.960%", tenants: 37, status: "Monitor" },
  { region: "LATAM", uptime: "99.927%", tenants: 21, status: "Optimize" },
];

export const workspaceCards = [
  { name: "Edge Commerce Ops", owner: "Amara Cho", api: 82, ai: 56, storage: "1.2 TB", region: "NA" },
  { name: "Global Sourcing", owner: "Ravi Kapoor", api: 71, ai: 49, storage: "980 GB", region: "EMEA" },
  { name: "Payments Bridge", owner: "Mia Torres", api: 94, ai: 61, storage: "2.1 TB", region: "APAC" },
  { name: "Audit Pipeline", owner: "Noah Reid", api: 63, ai: 39, storage: "410 GB", region: "LATAM" },
];

export const tenantRows: Array<EnterpriseRecord & { storage: string; users: number; tier: string; confidence: string; billing: string; region: string }> = [
  { id: "acme", name: "Acme Global Procurement", owner: "Priya Desai", status: "Healthy", risk: "Low", metric: "88 AI score", updated: "4 min", href: "/platform/tenants/acme", storage: "42 TB", users: 720, tier: "Enterprise AI", confidence: "95%", billing: "Paid", region: "NA" },
  { id: "helio", name: "HelioGrid Energy", owner: "Marta Silva", status: "Degraded", risk: "High", metric: "74 AI score", updated: "9 min", href: "/platform/tenants/helio", storage: "38 TB", users: 580, tier: "Enterprise", confidence: "72%", billing: "Delinquent", region: "EMEA" },
  { id: "nakamura", name: "Nakamura Manufacturing", owner: "Kenji Ito", status: "Watch", risk: "Medium", metric: "81 AI score", updated: "18 min", href: "/platform/tenants/nakamura", storage: "27 TB", users: 430, tier: "Scale", confidence: "81%", billing: "Paid", region: "APAC" },
  { id: "crescent", name: "Crescent Retail Group", owner: "Aisha Rahman", status: "Healthy", risk: "Low", metric: "92 AI score", updated: "31 min", href: "/platform/tenants/crescent", storage: "49 TB", users: 890, tier: "Enterprise AI", confidence: "96%", billing: "Paid", region: "LATAM" },
];

export const exposureRates: Record<string, number> = {
  NA: 42,
  EMEA: 59,
  APAC: 76,
  LATAM: 33,
};

export const planTiers = [
  { name: "Enterprise Core", price: "$22K/mo", details: ["30 tenants", "Core AI pack", "50 TB storage"], highlight: false },
  { name: "AI Ops", price: "$36K/mo", details: ["50 tenants", "Advanced AI pack", "120 TB storage"], highlight: true },
  { name: "HyperScale", price: "$58K/mo", details: ["Unlimited tenants", "Dedicated SRE", "250 TB storage"], highlight: false },
];

export const billingTrends = [
  { label: "Jan", value: 5.8 },
  { label: "Feb", value: 6.1 },
  { label: "Mar", value: 6.7 },
  { label: "Apr", value: 7.2 },
  { label: "May", value: 7.9 },
  { label: "Jun", value: 8.4 },
];

export const usageSeries = [
  { time: "00:00", api: 310, bandwidth: 82, tokens: 420 },
  { time: "04:00", api: 290, bandwidth: 75, tokens: 398 },
  { time: "08:00", api: 340, bandwidth: 94, tokens: 462 },
  { time: "12:00", api: 385, bandwidth: 108, tokens: 511 },
  { time: "16:00", api: 412, bandwidth: 122, tokens: 534 },
  { time: "20:00", api: 376, bandwidth: 99, tokens: 498 },
];

export const apiKeys = [
  { name: "Platform ingestion key", status: "Active", created: "3 days ago", usage: "3.2M calls" },
  { name: "Webhook dispatcher", status: "Rotating", created: "18 days ago", usage: "820K calls" },
  { name: "Analytics export key", status: "Active", created: "2 months ago", usage: "190K calls" },
];

export const modelRows = [
  { name: "VertexLink Vision", confidence: "93%", latency: "112ms", drift: "Low", hallucinations: "0.8%" },
  { name: "ProcureGPT", confidence: "88%", latency: "138ms", drift: "Medium", hallucinations: "1.7%" },
  { name: "Compliance Agent", confidence: "95%", latency: "97ms", drift: "Low", hallucinations: "0.5%" },
];

export const flagRows = [
  { name: "Dynamic Approval", rollout: 64, state: "Staged", tenants: 31 },
  { name: "AI Cost Saver", rollout: 21, state: "Beta", tenants: 12 },
  { name: "Realtime Webhooks", rollout: 89, state: "Canary", tenants: 54 },
];

export const notificationRows = [
  { id: "AL-112", type: "Security", message: "Suspicious service account login detected in EMEA.", severity: "High", time: "3m ago" },
  { id: "DEP-204", type: "Deployment", message: "Canary deployment delayed by one validation stage.", severity: "Medium", time: "9m ago" },
  { id: "AI-334", type: "AI", message: "Low-confidence prompt batch for vendor insights.", severity: "Medium", time: "12m ago" },
  { id: "BIL-077", type: "Billing", message: "Failed payment retry scheduled for tenant Acme Global.", severity: "High", time: "22m ago" },
];
