import { getEnterpriseModule } from "@/data/enterprise-modules";
import { PlatformDashboard } from "@/modules/enterprise/platform/dashboard";
import { notFound } from "next/navigation";

export default function PlatformDashboardPage() {
  const config = getEnterpriseModule("platform", "dashboard");
  if (!config) notFound();

  return <PlatformDashboard module={config} />;
}
