import { RegistryWorkspace, type RegistryRow } from "@/modules/master-data/registry-shell";

const rows: RegistryRow[] = [
  { id: "ind-1", name: "Industrial manufacturing vendor", version: "2025.1", owner: "Category mgmt", status: "active" },
  { id: "ind-2", name: "Cloud & SaaS provider", version: "2024.9", owner: "IT sourcing", status: "active" },
  { id: "ind-3", name: "Logistics 4PL partner", version: "2025.0", owner: "Logistics", status: "draft" },
];

export default function IndustryTemplatesPage() {
  return (
    <RegistryWorkspace
      title="Industry vendor templates"
      description="Preconfigured onboarding tasks, documents, and RFx shells by industry pattern."
      rows={rows}
    />
  );
}
