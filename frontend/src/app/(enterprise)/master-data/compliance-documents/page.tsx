import { RegistryWorkspace, type RegistryRow } from "@/modules/master-data/registry-shell";

const rows: RegistryRow[] = [
  { id: "cd-1", name: "Modern slavery attestation", version: "v3", owner: "Legal", status: "active" },
  { id: "cd-2", name: "ISO 27001 evidence pack", version: "v2.1", owner: "Security", status: "active" },
  { id: "cd-3", name: "Carbon disclosure (CDP-aligned)", version: "v1.4", owner: "ESG", status: "draft" },
];

export default function ComplianceDocumentsPage() {
  return (
    <RegistryWorkspace
      title="Compliance document library"
      description="Standard artifacts requested during onboarding and refresh cycles."
      rows={rows}
    />
  );
}
