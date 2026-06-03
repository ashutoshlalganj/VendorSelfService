import { notFound } from "next/navigation";
import { getEnterpriseModule } from "@/data/enterprise-modules";
import { EnterpriseModulePage } from "@/modules/enterprise/enterprise-module-page";
import { PlatformModuleRenderer } from "@/modules/enterprise/platform-module-renderers";

export default async function PlatformModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const config = getEnterpriseModule("platform", slug);
  if (!config) notFound();
  if (config.domain === "platform") {
    return <PlatformModuleRenderer module={config} />;
  }
  return <EnterpriseModulePage module={config} />;
}
