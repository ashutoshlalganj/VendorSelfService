import type { EnterpriseModule } from "@/data/enterprise-modules";
import { PlatformApi } from "@/modules/enterprise/platform/api";
import { PlatformBilling } from "@/modules/enterprise/platform/billing";
import { PlatformDashboard } from "@/modules/enterprise/platform/dashboard";
import { PlatformFallback } from "@/modules/enterprise/platform/fallback";
import { PlatformFlags } from "@/modules/enterprise/platform/flags";
import { PlatformModels } from "@/modules/enterprise/platform/models";
import { PlatformNotifications } from "@/modules/enterprise/platform/notifications";
import { PlatformPlans } from "@/modules/enterprise/platform/plans";
import { PlatformTenants } from "@/modules/enterprise/platform/tenants";
import { PlatformUsage } from "@/modules/enterprise/platform/usage";
import { PlatformWorkspaces } from "@/modules/enterprise/platform/workspaces";
import type { ComponentType } from "react";

type PlatformModuleComponent = ComponentType<{ module: EnterpriseModule }>;

const platformModuleRenderers: Record<string, PlatformModuleComponent> = {
  api: PlatformApi,
  billing: PlatformBilling,
  dashboard: PlatformDashboard,
  flags: PlatformFlags,
  models: PlatformModels,
  notifications: PlatformNotifications,
  plans: PlatformPlans,
  tenants: PlatformTenants,
  usage: PlatformUsage,
  workspaces: PlatformWorkspaces,
};

export function PlatformModuleRenderer({ module }: { module: EnterpriseModule }) {
  const Renderer = platformModuleRenderers[module.slug] ?? PlatformFallback;
  return <Renderer module={module} />;
}
