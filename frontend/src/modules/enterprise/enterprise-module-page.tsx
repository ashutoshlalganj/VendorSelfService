"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, Bot, CheckCircle2, Download, Filter, Play, Search, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import type { EnterpriseModule, EnterpriseRecord } from "@/data/enterprise-modules";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useThemeStore } from "@/stores/theme-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function EnterpriseModulePage({ module }: { module: EnterpriseModule }) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [tab, setTab] = React.useState(module.tabs[0]?.value ?? "overview");
  const [drawer, setDrawer] = React.useState<{ title: string; body: string } | null>(null);
  const [modal, setModal] = React.useState<{ title: string; body: string } | null>(null);
  const [selected, setSelected] = React.useState<EnterpriseRecord | null>(null);
  const isDark = useThemeStore((s) => s.resolved === "dark");
  const dark = isDark;
  const [flags, setFlags] = React.useState<Record<string, boolean>>({
    "AI Pack": true,
    "Beta RFx": false,
    "Strict SSO": true,
    "Realtime Webhooks": true,
  });

  const rows = module.records.filter((r) => `${r.name} ${r.owner} ${r.status} ${r.risk}`.toLowerCase().includes(query.toLowerCase()));

  const runAction = (label: string) => {
    if (/export|download/i.test(label)) {
      toast.success(`${label} queued in export center`);
      return;
    }
    if (/key|workflow|tenant|incident|flag|IdP|policy|model|optimization|eval|upgrade|quote|alert/i.test(label)) {
      setModal({ title: label, body: `A governed ${label.toLowerCase()} workflow has been opened with approvals, audit reference, and rollback simulation.` });
      return;
    }
    setDrawer({ title: label, body: `Detailed analytics for ${module.title}: trend drivers, anomaly explanation, actor trace, and recommended next steps.` });
  };

  return (
    <ProtectedRoute permission="platform.view">
      <div className={cn("space-y-5", isDark && "text-slate-100")}>
        <section className={cn("overflow-hidden rounded-lg border p-5", isDark ? "border-teal-400/15 bg-slate-900/80" : "bg-card")}>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-4xl">
              <Badge variant="outline" className={cn("gap-1", isDark && "border-teal-400/30 text-teal-200")}>
                <Sparkles className="h-3.5 w-3.5" />
                {module.eyebrow}
              </Badge>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{module.title}</h1>
              <p className={cn("mt-2 max-w-3xl text-sm", isDark ? "text-slate-400" : "text-muted-foreground")}>{module.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[module.primary, module.secondary, module.accent].map((label, i) => (
                <Button key={label} variant={i === 0 ? "default" : "outline"} onClick={() => runAction(label)} className={cn(isDark && i > 0 && "border-white/15 bg-white/5 text-white hover:bg-white/10")}>
                  {i === 0 ? <Play className="h-4 w-4" /> : i === 1 ? <Download className="h-4 w-4" /> : <Workflow className="h-4 w-4" />}
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {module.kpis.map((kpi) => (
            <button
              key={kpi.label}
              type="button"
              onClick={() => setDrawer({ title: kpi.label, body: kpi.detail })}
              className="text-start"
            >
              <Card className={cn("h-full transition hover:-translate-y-0.5 hover:shadow-lg", isDark && "border-white/10 bg-slate-900/70 text-slate-100")}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={cn("text-xs font-medium", isDark ? "text-slate-400" : "text-muted-foreground")}>{kpi.label}</p>
                      <p className="mt-2 text-3xl font-semibold">{kpi.value}</p>
                    </div>
                    <Badge variant={kpi.delta.includes("-") || kpi.delta === "OK" ? "success" : "secondary"}>{kpi.delta}</Badge>
                  </div>
                  <Progress value={Number.parseFloat(kpi.value) || 82} className="mt-4" />
                </CardContent>
              </Card>
            </button>
          ))}
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <TabsList>
              {module.tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
              ))}
            </TabsList>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Advanced search" className="w-72 ps-9" />
              </div>
              <Button variant="outline" onClick={() => setDrawer({ title: "Advanced filters", body: "Saved views, risk thresholds, tenant segments, regions, owners, and time windows are active for this module." })}>
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>

          <TabsContent value="overview" className="mt-4">
            <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
              <Card className={cn(isDark && "border-white/10 bg-slate-900/70 text-slate-100")}>
                <CardHeader>
                  <CardTitle className="text-base">Interactive operating analytics</CardTitle>
                  <CardDescription className={cn(isDark && "text-slate-400")}>Click a chart point to open a drill-down drawer.</CardDescription>
                </CardHeader>
                <CardContent className="h-80 min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={module.chart} onClick={(e) => e?.activeLabel && setDrawer({ title: `Analytics: ${e.activeLabel}`, body: `${module.title} drilldown for ${e.activeLabel}: demand, risk, usage, and AI confidence drivers.` })}>
                      <defs>
                        <linearGradient id={`fill-${module.slug}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                      <XAxis dataKey="label" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Area dataKey="a" stroke="hsl(var(--primary))" fill={`url(#fill-${module.slug})`} />
                      <Line dataKey="b" stroke="#14b8a6" strokeWidth={2} dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className={cn("border-primary/20 bg-primary/5", isDark && "border-teal-400/15 bg-slate-900/80 text-slate-100")}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Bot className="h-4 w-4" />
                    AI operating panel
                  </CardTitle>
                  <CardDescription className={cn(isDark && "text-slate-400")}>Every insight opens an evidence drawer.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {module.insights.map((insight, i) => (
                    <button key={insight} type="button" onClick={() => setDrawer({ title: `AI insight ${i + 1}`, body: insight })} className={cn("w-full rounded-md border p-3 text-start text-sm transition hover:bg-background/70", isDark && "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10")}>
                      <div className="mb-2 flex items-center justify-between">
                        <Badge variant={i === 0 ? "warning" : "secondary"}>AI-{i + 1}</Badge>
                        <span className="text-xs opacity-70">confidence {(0.94 - i * 0.05).toFixed(2)}</span>
                      </div>
                      {insight}
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="workflows" className="mt-4">
            <WorkflowBoard module={module} onOpen={setDrawer} dark={dark} />
          </TabsContent>

          <TabsContent value="analytics" className="mt-4">
            <Card className={cn(isDark && "border-white/10 bg-slate-900/70 text-slate-100")}>
              <CardHeader>
                <CardTitle className="text-base">Comparative module analytics</CardTitle>
                <CardDescription className={cn(isDark && "text-slate-400")}>Bars are clickable and open analytic overlays.</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={module.chart} onClick={(e) => e?.activeLabel && setDrawer({ title: `Comparative analytics: ${e.activeLabel}`, body: "Opened cross-tenant drilldown with cost, health, risk, and policy overlays." })}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Bar dataKey="a" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="c" fill="#14b8a6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit" className="mt-4">
            <RecordTable rows={rows} onSelect={(row) => row.href ? router.push(row.href) : setSelected(row)} onPreview={setSelected} dark={dark} />
          </TabsContent>
        </Tabs>

        {module.slug === "flags" ? (
          <Card className={cn(isDark && "border-white/10 bg-slate-900/70 text-slate-100")}>
            <CardHeader>
              <CardTitle className="text-base">Live rollout switches</CardTitle>
              <CardDescription className={cn(isDark && "text-slate-400")}>Toggles update instantly and write an audit event.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {Object.entries(flags).map(([name, enabled]) => (
                <div key={name} className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-xs text-muted-foreground">Targeted enterprise rollout</p>
                  </div>
                  <Switch checked={enabled} onCheckedChange={(v) => {
                    setFlags((prev) => ({ ...prev, [name]: v }));
                    toast.success(`${name} ${v ? "enabled" : "paused"}`);
                  }} />
                </div>
              ))}
            </CardContent>
          </Card>
        ) : null}

        {tab !== "audit" ? <RecordTable rows={rows} onSelect={(row) => row.href ? router.push(row.href) : setSelected(row)} onPreview={setSelected} dark={dark} /> : null}

        <Sheet open={!!drawer || !!selected} onOpenChange={(open) => !open && (setDrawer(null), setSelected(null))}>
          <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
            <SheetHeader>
              <SheetTitle>{selected?.name ?? drawer?.title}</SheetTitle>
              <SheetDescription>{selected ? `${selected.id} · ${selected.owner} · ${selected.updated}` : "Enterprise drilldown and audit-safe simulation."}</SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-4">
              {selected ? <RecordDetail record={selected} /> : <p className="text-sm leading-relaxed text-muted-foreground">{drawer?.body}</p>}
              <Button onClick={() => toast.success("Workflow step completed and audit event recorded")}>Run simulated workflow</Button>
            </div>
          </SheetContent>
        </Sheet>

        <Dialog open={!!modal} onOpenChange={(open) => !open && setModal(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{modal?.title}</DialogTitle>
              <DialogDescription>{modal?.body}</DialogDescription>
            </DialogHeader>
            <div className="rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground">
              Approval chain: requester → module owner → security/audit policy → completion event.
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setModal(null)}>Cancel</Button>
              <Button onClick={() => {
                toast.success(`${modal?.title} completed`);
                setModal(null);
              }}>Confirm workflow</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  );
}

function RecordTable({ rows, onSelect, onPreview, dark }: { rows: EnterpriseRecord[]; onSelect: (row: EnterpriseRecord) => void; onPreview: (row: EnterpriseRecord) => void; dark?: boolean }) {
  return (
    <Card className={cn(dark && "border-white/10 bg-slate-900/70 text-slate-100")}>
      <CardHeader>
        <CardTitle className="text-base">Enterprise smart grid</CardTitle>
        <CardDescription className={cn(dark && "text-slate-400")}>Rows navigate to detail pages or open a preview drawer.</CardDescription>
      </CardHeader>
      <CardContent className="overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead>Record</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Risk</TableHead>
              <TableHead>Metric</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} className="cursor-pointer" onClick={() => onSelect(row)}>
                <TableCell>
                  <div className="font-medium">{row.name}</div>
                  <div className="text-xs text-muted-foreground">{row.id}</div>
                </TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell><Badge variant={row.status === "Degraded" ? "warning" : "secondary"}>{row.status}</Badge></TableCell>
                <TableCell><RiskBadge risk={row.risk} /></TableCell>
                <TableCell>{row.metric}</TableCell>
                <TableCell>{row.updated}</TableCell>
                <TableCell>
                  <Button size="sm" variant="outline" onClick={(e) => {
                    e.stopPropagation();
                    onPreview(row);
                  }}>Preview</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function RiskBadge({ risk }: { risk: EnterpriseRecord["risk"] }) {
  return <Badge variant={risk === "Critical" || risk === "High" ? "destructive" : risk === "Medium" ? "warning" : "success"}>{risk}</Badge>;
}

function RecordDetail({ record }: { record: EnterpriseRecord }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Info label="Owner" value={record.owner} />
        <Info label="Status" value={record.status} />
        <Info label="Metric" value={record.metric} />
        <Info label="Risk" value={record.risk} />
      </div>
      <div className="rounded-md border p-3 text-sm text-muted-foreground">
        Audit reference VX-{record.id.toUpperCase()} includes actor trace, evidence snapshot, approval policy, AI explanation, and export-ready compliance packet.
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}

function WorkflowBoard({ module, onOpen, dark }: { module: EnterpriseModule; onOpen: (v: { title: string; body: string }) => void; dark?: boolean }) {
  const lanes = [
    ["Intake", AlertTriangle, "New requests, anomalies, policy triggers"],
    ["Approval", ShieldCheck, "Dual-control review and inherited policy checks"],
    ["Execution", Workflow, "Operational workflow and integration automation"],
    ["Evidence", CheckCircle2, "Audit packet, export center, immutable timeline"],
  ] as const;
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {lanes.map(([name, Icon, text], index) => (
        <button key={name} type="button" onClick={() => onOpen({ title: `${module.title}: ${name}`, body: `${text}. Stage ${index + 1} contains owners, SLA clocks, AI recommendations, and audit events.` })} className="text-start">
          <Card className={cn("h-full transition hover:-translate-y-0.5 hover:shadow-lg", dark && "border-white/10 bg-slate-900/70 text-slate-100")}>
            <CardContent className="p-4">
              <Icon className="h-5 w-5 text-primary" />
              <p className="mt-4 font-semibold">{name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        </button>
      ))}
    </div>
  );
}
