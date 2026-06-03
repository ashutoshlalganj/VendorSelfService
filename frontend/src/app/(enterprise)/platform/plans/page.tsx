import { getEnterpriseModule } from "@/data/enterprise-modules";
import { PlatformPlans } from "@/modules/enterprise/platform/plans";
import { notFound } from "next/navigation";

export default function PlatformPlansPage() {
  const config = getEnterpriseModule("platform", "plans");
  if (!config) notFound();

  return <PlatformPlans module={config} />;
}
