import { getEnterpriseModule } from "@/data/enterprise-modules";
import { PlatformWorkspaces } from "@/modules/enterprise/platform/workspaces";
import { notFound } from "next/navigation";

export default function PlatformWorkspacesPage() {
  const config = getEnterpriseModule("platform", "workspaces");
  if (!config) notFound();

  return <PlatformWorkspaces module={config} />;
}
