import { RegistryWorkspace, type RegistryRow } from "@/modules/master-data/registry-shell";

const rows: RegistryRow[] = [
  { id: "esg-1", name: "Scope 1 & 2 questionnaire", version: "FY25", owner: "ESG", status: "active" },
  { id: "esg-2", name: "Diversity spend reporting", version: "2025-Q2", owner: "Diversity office", status: "active" },
  { id: "esg-3", name: "Circular packaging pledge", version: "draft", owner: "Packaging CoE", status: "draft" },
];

export default function EsgTemplatesPage() {
  return <RegistryWorkspace title="ESG templates" description="Structured assessments aligned to disclosure programs." rows={rows} />;
}
