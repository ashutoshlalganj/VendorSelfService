import { getEnterpriseModule } from "@/data/enterprise-modules";
import { PlatformTenants } from "@/modules/enterprise/platform/tenants";
import { notFound } from "next/navigation";

export default function PlatformTenantsPage() {
  const config = getEnterpriseModule("platform", "tenants");
  if (!config) notFound();

  return <PlatformTenants module={config} />;
}
