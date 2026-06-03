"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { isOpsRole } from "@/config/role-themes";
import { ProcurementDashboard } from "@/modules/procurement/procurement-workspace";
import { FinanceDashboard } from "@/modules/dashboard/finance-dashboard";
import { SecurityDashboard } from "@/modules/dashboard/security-dashboard";
import { SupportDashboard } from "@/modules/dashboard/support-dashboard";
import { ViewerDashboard } from "@/modules/dashboard/viewer-dashboard";

/** Routes each role to a visually distinct home dashboard without changing APIs. */
export function RoleDashboardRouter() {
  const router = useRouter();
  const role = useAuthStore((s) => s.user?.role ?? "client_admin");

  useEffect(() => {
    if (isOpsRole(role)) {
      router.replace("/platform/dashboard");
    }
  }, [role, router]);

  if (isOpsRole(role)) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Opening platform operations center…
      </div>
    );
  }

  if (role === "finance_admin") return <FinanceDashboard />;
  if (role === "security_admin") return <SecurityDashboard />;
  if (role === "support_agent") return <SupportDashboard />;
  if (role === "viewer") return <ViewerDashboard />;
  if (role === "procurement_admin" || role === "client_admin") return <ProcurementDashboard />;

  return <ProcurementDashboard />;
}
