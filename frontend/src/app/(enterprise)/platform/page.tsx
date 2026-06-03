"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useThemeStore } from "@/stores/theme-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { DataTable } from "@/features/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";

const telemetry = [
  { m: "01:00", api: 82, jobs: 61, ai: 44 },
  { m: "04:00", api: 78, jobs: 66, ai: 52 },
  { m: "07:00", api: 91, jobs: 74, ai: 63 },
  { m: "10:00", api: 97, jobs: 69, ai: 71 },
  { m: "13:00", api: 88, jobs: 79, ai: 68 },
  { m: "16:00", api: 94, jobs: 83, ai: 76 },
];

type Tenant = { name: string; region: string; plan: string; health: number; aiSpend: string; status: string };
const tenants: Tenant[] = [
  { name: "Acme Global Procurement", region: "US-East", plan: "Enterprise AI", health: 98, aiSpend: "$42K", status: "Healthy" },
  { name: "Nakamura Manufacturing", region: "APAC", plan: "Enterprise", health: 91, aiSpend: "$31K", status: "Watch" },
  { name: "HelioGrid Energy", region: "EU-West", plan: "Scale", health: 87, aiSpend: "$18K", status: "Degraded" },
  { name: "Crescent Retail Group", region: "MEA", plan: "Enterprise AI", health: 96, aiSpend: "$27K", status: "Healthy" },
  { name: "Northstar Health", region: "US-West", plan: "Sandbox", health: 93, aiSpend: "$6K", status: "Healthy" },
];

export default function PlatformPage() {
  const router = useRouter();
  const isDark = useThemeStore((s) => s.resolved === "dark");
  const view = useSearchParams().get("view") ?? "overview";

  useEffect(() => {
    router.replace("/platform/dashboard");
  }, [router]);
  const columns = React.useMemo<ColumnDef<Tenant>[]>(
    () => [
      { accessorKey: "name", header: "Tenant" },
      { accessorKey: "region", header: "Region" },
      { accessorKey: "plan", header: "Plan" },
      { accessorKey: "aiSpend", header: "AI spend" },
      {
        accessorKey: "health",
        header: "Health",
        cell: ({ row }) => (
          <div className="min-w-32">
            <div className="mb-1 flex justify-between text-xs">
              <span>{row.original.health}%</span>
              <span>{row.original.status}</span>
            </div>
            <Progress value={row.original.health} />
          </div>
        ),
      },
      { accessorKey: "status", header: "Status", cell: ({ row }) => <Badge variant={row.original.status === "Degraded" ? "warning" : "secondary"}>{row.original.status}</Badge> },
    ],
    [],
  );

  return (
    <ProtectedRoute permission="platform.view">
      <div className="space-y-5">
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white text-slate-950 p-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-emerald-400/30 text-emerald-200">Platform Admin</Badge>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Platform control: {view.replaceAll("-", " ")}</h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-400">
              Super-admin command surface for tenants, billing, infrastructure, security, AI governance, jobs, queues, and global feature rollout.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="border-slate-200 bg-white text-slate-900 hover:bg-slate-50">Create tenant</Button>
            <Button variant="outline" className="border-slate-200 bg-white text-slate-900 hover:bg-slate-50">Suspend tenant</Button>
            <Button>Open incident</Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {[
            ["System uptime", "99.992%", "SLA protected"],
            ["Queue backlog", "3", "Bank bridge only"],
            ["Prompt incidents", "2", "Needs governance"],
            ["API p95", "184 ms", "Global edge"],
            ["Storage", "8.4 TB", "+11% MoM"],
          ].map(([k, v, h]) => (
            <Card key={k} className="border-slate-200 bg-white text-slate-950 shadow-sm">
              <CardHeader className="pb-2">
                <CardDescription className="text-slate-400">{k}</CardDescription>
                <CardTitle className="text-2xl">{v}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">{h}</CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="tenants">
          <TabsList>
            <TabsTrigger value="tenants">Tenant grid</TabsTrigger>
            <TabsTrigger value="infra">Infrastructure</TabsTrigger>
            <TabsTrigger value="ai">AI governance</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>
          <TabsContent value="tenants" className="mt-4">
            <DataTable columns={columns} data={tenants} />
          </TabsContent>
          <TabsContent value="infra" className="mt-4">
            <div className="grid gap-4 xl:grid-cols-2">
              <Chart title="API, Job, and AI Load">
                <AreaChart data={telemetry}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                  <XAxis dataKey="m" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area dataKey="api" stroke="#10b981" fill="#10b98133" />
                  <Area dataKey="jobs" stroke="#38bdf8" fill="#38bdf833" />
                  <Area dataKey="ai" stroke="#a78bfa" fill="#a78bfa33" />
                </AreaChart>
              </Chart>
              <Chart title="Deployment Status">
                <BarChart data={[{ k: "Prod", v: 19 }, { k: "Canary", v: 4 }, { k: "Rollback", v: 1 }, { k: "Queued", v: 7 }]}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                  <XAxis dataKey="k" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="v" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </Chart>
            </div>
          </TabsContent>
          <TabsContent value="ai" className="mt-4 grid gap-4 md:grid-cols-3">
            {["Prompt Monitoring", "AI Explainability", "AI Cost Tracking", "Confidence Reports", "Incident Logs", "Model Control"].map((title, i) => (
              <Card key={title}>
                <CardHeader>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription>Governance control plane and audit trail.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <Progress value={88 - i * 7} />
                  <p>Policy coverage, override workflow, and tenant-level evidence are simulated with enterprise-grade seed data.</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          <TabsContent value="security" className="mt-4 grid gap-4 md:grid-cols-3">
            {["Threat Detection", "Session Monitoring", "SSO/SAML", "Access Policies", "Global RBAC", "Audit Logs"].map((title) => (
              <Card key={title}>
                <CardHeader>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription>Zero-trust posture for multi-tenant SaaS operations.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant={title === "Threat Detection" ? "warning" : "secondary"}>{title === "Threat Detection" ? "9 alerts" : "Healthy"}</Badge>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}

function Chart({ title, children }: { title: string; children: React.ReactElement }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>Live operational telemetry, simulated.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
