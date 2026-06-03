import type { ActivityItem } from "@/types";

export const seedActivities: ActivityItem[] = [
  {
    id: "a1",
    vendorId: "v-001",
    title: "Bank verification completed",
    description: "Micro-deposit matched. Account ending ••42 confirmed.",
    actor: "System",
    at: new Date(Date.now() - 3600000 * 5).toISOString(),
    type: "system",
  },
  {
    id: "a2",
    vendorId: "v-001",
    title: "Contract amendment approved",
    description: "Liability cap adjusted per legal review.",
    actor: "Priya Desai",
    at: new Date(Date.now() - 3600000 * 28).toISOString(),
    type: "approval",
  },
  {
    id: "a3",
    vendorId: "v-001",
    title: "Note added",
    description: "Quarterly business review scheduled with category owner.",
    actor: "Marcus Chen",
    at: new Date(Date.now() - 3600000 * 52).toISOString(),
    type: "note",
  },
  {
    id: "a4",
    vendorId: "v-002",
    title: "Sanctions screening escalated",
    description: "Potential name match on subsidiary entity — awaiting analyst.",
    actor: "Verification Bot",
    at: new Date(Date.now() - 3600000 * 2).toISOString(),
    type: "system",
  },
  {
    id: "a5",
    vendorId: "v-002",
    title: "ESG questionnaire submitted",
    description: "Scope 1 & 2 emissions data uploaded for FY25.",
    actor: "Elena Rossi",
    at: new Date(Date.now() - 3600000 * 8).toISOString(),
    type: "document",
  },
];
