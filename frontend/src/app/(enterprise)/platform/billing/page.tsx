import { getEnterpriseModule } from "@/data/enterprise-modules";
import { PlatformBilling } from "@/modules/enterprise/platform/billing";
import { notFound } from "next/navigation";

export default function PlatformBillingPage() {
  const config = getEnterpriseModule("platform", "billing");
  if (!config) notFound();

  return <PlatformBilling module={config} />;
}
