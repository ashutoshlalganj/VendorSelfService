import type { NotificationItem } from "@/types";

export const seedNotifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Contract CL-2044 approaching renewal",
    body: "Auto-renew clause triggers in 45 days for Northwind Logistics.",
    at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
    href: "/contracts/cl-2044",
  },
  {
    id: "n2",
    title: "Verification queue: 3 high-priority cases",
    body: "Sanctions hits require secondary review before EOD SLA.",
    at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    read: false,
    href: "/verification",
  },
  {
    id: "n3",
    title: "RFx RFP-118 responses received",
    body: "7 vendors submitted proposals. Evaluation window opens.",
    at: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    read: true,
    href: "/rfx/rfp-118",
  },
  {
    id: "n4",
    title: "ESG disclosure due",
    body: "Strategic vendor Helios Materials requires updated carbon report.",
    at: new Date(Date.now() - 1000 * 60 * 720).toISOString(),
    read: true,
    href: "/compliance",
  },
];
