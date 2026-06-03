"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "@/components/ui/table";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Building2
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo,useState } from "react";
import { toast } from "sonner";
import {
regionStatuses,
tenantRows
} from "./platform-data";

export function PlatformTenants({ module }: { module: EnterpriseModule }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [view, setView] = useState("All tenants");

  const filteredRows = useMemo(
    () => tenantRows.filter((row) => {
      const search = `${row.name} ${row.owner} ${row.tier} ${row.region} ${row.billing}`.toLowerCase();
      return search.includes(query.toLowerCase()) && (regionFilter === "All" || row.region === regionFilter);
    }),
    [query, regionFilter],
  );

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-cyan-400/10 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-cyan-400/30 text-cyan-200 gap-2">
              <Building2 className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Suspend tenant", variant: "destructive" },
              { label: "Enable AI feature", variant: "outline" },
              { label: "Impersonate tenant", variant: "outline" },
              { label: "Open incident", variant: "outline" },
              { label: "Upgrade subscription", variant: "default" },
            ].map((action) => (
              <Button key={action.label} variant={action.variant as "default" | "outline" | "destructive"} onClick={() => toast.success(`${action.label} action queued`)}>
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Tenant risk segmentation</CardTitle>
            <CardDescription className="text-slate-600">AI-enriched health and confidence scoring across tenant cohorts.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Healthy", value: 2 },
                  { label: "Watch", value: 1 },
                  { label: "Degraded", value: 1 },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-slate-200/70 p-4">
                    <p className="text-xs text-slate-600 uppercase tracking-[0.2em]">{item.label}</p>
                    <p className="mt-3 text-3xl font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-slate-200/70 p-4">
                <p className="text-xs text-slate-600 uppercase tracking-[0.2em]">AI confidence drift</p>
                <Progress value={87} className="mt-4" />
                <p className="mt-2 text-sm text-slate-600">Tenant confidence is steady, but one region requires deeper model governance.</p>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200/70 p-4">
              <p className="text-xs text-slate-600 uppercase tracking-[0.2em]">Saved views</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['High risk', 'AI usage', 'Billing overdue', 'NA region'].map((viewName) => (
                  <Button key={viewName} variant="outline" size="sm" onClick={() => { setView(viewName); setRegionFilter("All"); setQuery(""); }}>{viewName}</Button>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-600">Current view: <span className="font-medium text-slate-950">{view}</span></p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Tenant analytics by region</CardTitle>
            <CardDescription className="text-slate-600">Group and filter tenants using region and subscription tier.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {['All','NA','EMEA','APAC','LATAM'].map((regionName) => (
                <Button key={regionName} variant={regionFilter === regionName ? "default" : "outline"} size="sm" onClick={() => setRegionFilter(regionName)}>{regionName}</Button>
              ))}
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 space-y-3">
              {regionStatuses.map((item) => (
                <div key={item.region} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.region}</p>
                    <p className="text-xs text-slate-600">Uptime {item.uptime}</p>
                  </div>
                  <Badge variant={item.status === "Healthy" ? "success" : item.status === "Watch" ? "warning" : "secondary"}>{item.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-3xl border border-slate-200/70 bg-white text-slate-950">
        <div className="flex flex-col gap-4 border-b border-slate-200/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Tenant operational grid</h2>
            <p className="text-sm text-slate-600">Click any tenant to open the Tenant 360 workspace.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Input placeholder="Search tenants" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full max-w-sm" />
            <Badge variant="secondary">{filteredRows.length} matching tenants</Badge>
          </div>
        </div>
        <div className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>AI score</TableHead>
                <TableHead>Storage</TableHead>
                <TableHead>Billing</TableHead>
                <TableHead>Region</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRows.map((row) => (
                <TableRow key={row.id} className="cursor-pointer hover:bg-slate-50" onClick={() => router.push(row.href ?? "/platform/tenants")}> 
                  <TableCell>
                    <div className="font-medium">{row.name}</div>
                    <div className="text-xs text-slate-600">{row.owner}</div>
                  </TableCell>
                  <TableCell>{row.tier}</TableCell>
                  <TableCell><Progress value={Number(row.metric.slice(0, 2))} /></TableCell>
                  <TableCell>{row.confidence}</TableCell>
                  <TableCell>{row.storage}</TableCell>
                  <TableCell>{row.billing}</TableCell>
                  <TableCell>{row.region}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
