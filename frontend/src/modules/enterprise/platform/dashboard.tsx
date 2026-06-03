"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import { cn } from "@/lib/utils";
import {
Sparkles
} from "lucide-react";
import { useState } from "react";
import {
CartesianGrid,
Line,
LineChart,
ReferenceLine,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis
} from "recharts";
import { toast } from "sonner";
import { useThemeStore } from "@/stores/theme-store";
import {
regionStatuses
} from "./platform-data";

export function PlatformDashboard({ module }: { module: EnterpriseModule }) {
  const [region, setRegion] = useState("Global");
  const [selectedIncident, setSelectedIncident] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<string | null>(null);
  const isDark = useThemeStore((s) => s.resolved === "dark");

  const incidents = [
    { id: "INC-9081", title: "API gateway latency spike", severity: "Critical", region: "APAC", status: "Monitoring" },
    { id: "INC-9022", title: "Queue backlog threshold breached", severity: "High", region: "EMEA", status: "Investigating" },
    { id: "INC-9007", title: "AI moderation false positives", severity: "Medium", region: "NA", status: "Assigned" },
    { id: "INC-8890", title: "Storage allocation warning", severity: "Low", region: "LATAM", status: "Scheduled" },
  ];

  const heatmap = [
    { label: "API", value: 82, color: "bg-cyan-500/20 text-cyan-300" },
    { label: "AI", value: 61, color: "bg-emerald-500/20 text-emerald-300" },
    { label: "QUEUE", value: 47, color: "bg-sky-500/20 text-sky-300" },
    { label: "SEC", value: 29, color: "bg-rose-500/20 text-rose-300" },
    { label: "DB", value: 56, color: "bg-violet-500/20 text-violet-300" },
    { label: "SYS", value: 73, color: "bg-lime-500/20 text-lime-300" },
  ];

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white shadow-2xl shadow-slate-200/70 p-6">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-teal-400/30 text-teal-200 gap-2">
              <Sparkles className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button variant="outline" className="border-slate-200 bg-slate-50 text-slate-950 hover:bg-slate-100" onClick={() => setDrawer("openIncident")}>Incident center</Button>
            <Button variant="outline" className="border-slate-200 bg-slate-50 text-slate-950 hover:bg-slate-100" onClick={() => setDrawer("regionAnalytics")}>Region analytics</Button>
            <Button onClick={() => setDrawer("slaDrill")}>Drill into SLA</Button>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr] xl:items-start mt-6">
          <Card className="border-slate-200/70 rounded-3xl border bg-white text-slate-950">
            <CardHeader>
              <CardTitle className="text-base">Operational telemetry stream</CardTitle>
              <CardDescription className="text-slate-400">Live analytics and service-level behavior across global infrastructure.</CardDescription>
            </CardHeader>
            <CardContent className="h-[420px] p-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={module.chart} onClick={(event) => event?.activeLabel && setDrawer(`telemetry:${event.activeLabel}`)}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#94a3b8" />
                  <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                  <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#334155", background: "#020617", color: "#e2e8f0" }} />
                  <Line type="monotone" dataKey="a" stroke="#14b8a6" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="b" stroke="#3b82f6" strokeWidth={3} dot={false} />
                  <ReferenceLine y={80} label="SLA" stroke="#06b6d4" strokeDasharray="4 4" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Card className={cn("rounded-3xl border", isDark ? "border-white/10 bg-slate-900/75 text-slate-100" : "border-slate-200/70 bg-white text-slate-950")}>
              <CardHeader>
                <CardTitle className="text-base">Region pulse</CardTitle>
                <CardDescription className="text-slate-400">Click a region to filter all widgets.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {regionStatuses.map((item) => (
                  <button key={item.region} type="button" className={cn("flex w-full items-center justify-between rounded-2xl p-4 transition", region === item.region ? "bg-teal-500/10 border border-teal-400/20" : "border border-slate-200 hover:border-slate-300")}
                    onClick={() => setRegion(item.region)}>
                    <div>
                      <p className="font-medium">{item.region}</p>
                      <p className="text-xs text-slate-500">{item.tenants} tenants · {item.uptime}</p>
                    </div>
                    <Badge variant={item.status === "Healthy" ? "success" : item.status === "Watch" ? "warning" : "secondary"}>{item.status}</Badge>
                  </button>
                ))}
              </CardContent>
            </Card>
            <Card className={cn("rounded-3xl border", isDark ? "border-white/10 bg-slate-900/75 text-slate-100" : "border-slate-200/70 bg-white text-slate-950")}>
              <CardHeader>
                <CardTitle className="text-base">AI moderation alerts</CardTitle>
                <CardDescription className="text-slate-400">Alerts that influence platform governance and policy enforcement.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {incidents.slice(0, 3).map((incident) => (
                  <button key={incident.id} type="button" className="w-full rounded-2xl border border-slate-200 p-4 text-left hover:border-teal-400/50" onClick={() => setSelectedIncident(incident.id)}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">{incident.title}</p>
                      <Badge variant={incident.severity === "Critical" ? "destructive" : incident.severity === "High" ? "warning" : "secondary"}>{incident.severity}</Badge>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{incident.region} · {incident.status}</p>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
          <Card className={cn("border rounded-3xl", isDark ? "border-white/10 bg-slate-900/75 text-slate-100" : "border-slate-200/70 bg-white text-slate-950")}>
            <CardHeader>
              <CardTitle className="text-base">Incident heatmap</CardTitle>
              <CardDescription className="text-slate-400">Operational risk across telemetry domains.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {heatmap.map((cell) => (
                <button key={cell.label} type="button" className={cn("rounded-3xl p-5 text-left", cell.color)} onClick={() => setDrawer(`heatmap:${cell.label}`)}>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{cell.label}</p>
                  <p className="mt-3 text-3xl font-semibold">{cell.value}%</p>
                  <p className="mt-2 text-xs text-slate-500">Operational intensity</p>
                </button>
              ))}
            </CardContent>
          </Card>
          <Card className={cn("border rounded-3xl", isDark ? "border-white/10 bg-slate-900/75 text-slate-100" : "border-slate-200/70 bg-white text-slate-950")}>
            <CardHeader>
              <CardTitle className="text-base">Deployment timeline</CardTitle>
              <CardDescription className="text-slate-400">Recent platform rollout events and stabilization actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { at: "02:16 UTC", event: "Prod canary rollout started", status: "In progress" },
                { at: "03:42 UTC", event: "API enforcement policy deployed", status: "Success" },
                { at: "05:10 UTC", event: "Queue retry threshold adjusted", status: "Success" },
                { at: "06:28 UTC", event: "AI moderation rule updated", status: "Pending" },
              ].map((item) => (
                <div key={item.at} className="rounded-3xl border border-slate-800 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{item.event}</p>
                    <Badge variant={item.status === "In progress" ? "warning" : item.status === "Success" ? "success" : "secondary"}>{item.status}</Badge>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{item.at}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <Sheet open={!!drawer || !!selectedIncident} onOpenChange={(open) => { if (!open) { setDrawer(null); setSelectedIncident(null); } }}>
        <SheetContent className="w-full sm:max-w-2xl">
          <SheetHeader>
            <SheetTitle>{selectedIncident ? `Incident ${selectedIncident}` : drawer?.replace(":", " ")}</SheetTitle>
            <SheetDescription>{selectedIncident ? "Investigative details and mitigation steps." : "Operational detail pane for the selected metric."}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            {selectedIncident ? (
              <div>
                <p className="font-semibold">Triage notes</p>
                <p className="mt-2">This incident is correlated to an increased error rate from the APAC API gateway cluster. A rollback checkpoint is scheduled and a threshold alert is being reviewed.</p>
              </div>
            ) : (
              <p>{drawer ? `Drilldown analytics for ${drawer}.` : "Select a metric or incident to open its operational detail pane."}</p>
            )}
            <Button onClick={() => toast.success("Analysis shared with operations team")}>Share with ops</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
