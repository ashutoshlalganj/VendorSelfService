import { notFound } from "next/navigation";
import { getEnterpriseModule } from "@/data/enterprise-modules";
import { EnterpriseModulePage } from "@/modules/enterprise/enterprise-module-page";

export default async function AiModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const config = getEnterpriseModule("ai", slug);
  if (!config) notFound();
  return <EnterpriseModulePage module={config} />;
}
