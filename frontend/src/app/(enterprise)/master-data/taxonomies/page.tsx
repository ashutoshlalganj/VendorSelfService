import { RegistryWorkspace, type RegistryRow } from "@/modules/master-data/registry-shell";

const rows: RegistryRow[] = [
  { id: "tx-1", name: "Indirect — Professional services", version: "2025.2", owner: "Taxonomy council", status: "active" },
  { id: "tx-2", name: "Direct materials — Electronics", version: "2025.2", owner: "Taxonomy council", status: "active" },
  { id: "tx-3", name: "Logistics — Road & air", version: "2024.11", owner: "Logistics CoE", status: "deprecated" },
];

export default function TaxonomiesPage() {
  return (
    <RegistryWorkspace
      title="Vendor taxonomies"
      description="Hierarchical categories used for segmentation, RFx scoping, and spend roll-ups."
      rows={rows}
    />
  );
}
