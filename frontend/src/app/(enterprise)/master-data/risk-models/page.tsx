import { RegistryWorkspace, type RegistryRow } from "@/modules/master-data/registry-shell";

const rows: RegistryRow[] = [
  { id: "rm-1", name: "Global default — weighted risk", version: "5.0", owner: "Risk", status: "active" },
  { id: "rm-2", name: "Manufacturing uplift pack", version: "2.2", owner: "Risk", status: "active" },
  { id: "rm-3", name: "Financial stress overlay", version: "1.0-beta", owner: "Finance", status: "pilot" },
];

export default function RiskModelsPage() {
  return (
    <RegistryWorkspace title="Risk scoring models" description="Tenant-tunable coefficients feeding vendor risk scores." rows={rows} />
  );
}
