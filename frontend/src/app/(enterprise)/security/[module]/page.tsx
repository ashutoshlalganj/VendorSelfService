import { notFound } from "next/navigation";
import { getEnterpriseModule } from "@/data/enterprise-modules";
import { EnterpriseModulePage } from "@/modules/enterprise/enterprise-module-page";

export default async function SecurityModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const config = getEnterpriseModule("security", slug);
  if (!config) notFound();
  return <EnterpriseModulePage module={config} />;
}
