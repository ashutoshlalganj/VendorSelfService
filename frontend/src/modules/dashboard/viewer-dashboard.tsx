"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  BarChart3,
  Download,
  FileText,
  Globe2,
  Leaf,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  executiveApprovals,
  executiveBriefings,
  executiveKpis,
  executiveSpendByRegion,
  executiveSpendTrend,
} from "@/data/enterprise-seed";
import { exportRowsToCsv } from "@/lib/export-csv";
import { toast } from "sonner";

export function ViewerDashboard() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 shadow-sm dark:border-white/10 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="gap-1 border-slate-300 bg-white dark:border-white/15 dark:bg-white/5">
              <Lock className="h-3.5 w-3.5" />
              Executive read-only workspace
            </Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Board intelligence briefing</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Curated spend, risk, compliance, and contract outlook — export-ready with no configuration or edit access.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => {
                exportRowsToCsv(
                  "executive-kpi-pack",
                  executiveKpis.map((k) => ({ metric: k.label, value: k.value, trend: k.delta })),
                );
                toast.success("Executive KPI pack exported");
              }}
            >
              <Download className="h-4 w-4" />
              Export board pack
            </Button>
            <Button variant="outline" onClick={() => router.push("/spend")}>
              Spend analytics
            </Button>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {executiveKpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <button
              type="button"
              onClick={() => kpi.href && router.push(kpi.href)}
              className="w-full text-left"
            >
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{kpi.value}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <Badge variant="secondary" className="text-[10px]">
                      {kpi.delta}
                    </Badge>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </button>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Spend trajectory & risk overlay</CardTitle>
            <CardDescription>Six-month managed spend with portfolio risk index.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={executiveSpendTrend}
                onClick={(e) => e?.activeLabel && router.push(`/spend?month=${e.activeLabel}`)}
                style={{ cursor: "pointer" }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="m" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line type="monotone" dataKey="risk" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-primary/15 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              AI executive summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            {executiveBriefings.map((line) => (
              <p key={line} className="rounded-lg border bg-background/80 p-3 leading-relaxed">
                {line}
              </p>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Regional spend exposure</CardTitle>
            <CardDescription>Click a region to open spend cube filtered view.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={executiveSpendByRegion}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="spend"
                  fill="hsl(var(--primary))"
                  radius={[6, 6, 0, 0]}
                  onClick={(data) => router.push(`/spend?region=${(data as { region?: string }).region ?? ""}`)}
                  style={{ cursor: "pointer" }}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Compliance health trend</CardTitle>
            <CardDescription>Evidence completion rate by month.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={executiveSpendTrend}>
                <defs>
                  <linearGradient id="execCompliance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="m" />
                <YAxis domain={[75, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="compliance" stroke="#10b981" fill="url(#execCompliance)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Pending executive approvals</CardTitle>
            <CardDescription>Read-only queue — routing actions require procurement or platform roles.</CardDescription>
          </div>
          <Badge variant="outline" className="w-fit gap-1">
            <Lock className="h-3 w-3" />
            View only
          </Badge>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Due</TableHead>
                <TableHead className="text-end">Detail</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {executiveApprovals.map((row) => (
                <TableRow key={row.id} className="cursor-pointer hover:bg-muted/50" onClick={() => router.push(row.href)}>
                  <TableCell>
                    <p className="font-medium">{row.title}</p>
                    <p className="text-xs text-muted-foreground">{row.id}</p>
                  </TableCell>
                  <TableCell>{row.owner}</TableCell>
                  <TableCell>{row.value}</TableCell>
                  <TableCell>
                    <Badge variant={row.priority === "Critical" ? "destructive" : "warning"}>{row.due}</Badge>
                  </TableCell>
                  <TableCell className="text-end">
                    <Button variant="ghost" size="sm" asChild onClick={(e) => e.stopPropagation()}>
                      <Link href={row.href}>Open</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <QuickTile icon={Globe2} title="Regional exposure" value="APAC 28%" href="/spend" hint="Highest weighted risk in semiconductors." />
        <QuickTile icon={ShieldCheck} title="Audit readiness" value="94%" href="/compliance" hint="Strategic vendor evidence current." />
        <QuickTile icon={FileText} title="Contract renewals" value="$72M" href="/contracts" hint="12 agreements inside 90 days." />
        <QuickTile icon={Leaf} title="ESG posture" value="86%" href="/compliance" hint="Tier-2 carbon gaps closing." />
        <QuickTile icon={BarChart3} title="Vendor health" value="88/100" href="/vendors" hint="SLA-weighted composite score." />
        <QuickTile icon={TrendingUp} title="Savings YTD" value="$42.8M" href="/spend" hint="Sourcing-led realized savings." />
      </div>
    </div>
  );
}

function QuickTile({
  icon: Icon,
  title,
  value,
  hint,
  href,
}: {
  icon: typeof Globe2;
  title: string;
  value: string;
  hint: string;
  href: string;
}) {
  return (
    <Link href={href} className="block rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-2xl font-semibold">{value}</p>
        </div>
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{hint}</p>
      <Progress value={parseInt(value) || 72} className="mt-4" />
    </Link>
  );
}
