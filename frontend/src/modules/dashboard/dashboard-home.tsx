"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { ComponentProps } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock3,
  Database,
  DollarSign,
  FileText,
  Gavel,
  Globe2,
  HeartPulse,
  Radio,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const platformSeries = [
  { m: "Jan", revenue: 9.8, tenants: 104, errors: 0.19, ai: 21 },
  { m: "Feb", revenue: 10.4, tenants: 111, errors: 0.16, ai: 26 },
  { m: "Mar", revenue: 11.1, tenants: 119, errors: 0.22, ai: 31 },
  { m: "Apr", revenue: 12.6, tenants: 126, errors: 0.14, ai: 37 },
  { m: "May", revenue: 13.8, tenants: 137, errors: 0.11, ai: 44 },
  { m: "Jun", revenue: 15.2, tenants: 148, errors: 0.09, ai: 52 },
];

const procurementSeries = [
  { m: "Jan", spend: 42, risk: 41, compliance: 86 },
  { m: "Feb", spend: 45, risk: 39, compliance: 88 },
  { m: "Mar", spend: 51, risk: 43, compliance: 84 },
  { m: "Apr", spend: 49, risk: 45, compliance: 82 },
  { m: "May", spend: 55, risk: 38, compliance: 89 },
  { m: "Jun", spend: 58, risk: 36, compliance: 91 },
];

const viewerSeries = [
  { m: "Jan", spend: 31, risk: 28, compliance: 82 },
  { m: "Feb", spend: 34, risk: 29, compliance: 83 },
  { m: "Mar", spend: 37, risk: 31, compliance: 85 },
  { m: "Apr", spend: 41, risk: 30, compliance: 86 },
  { m: "May", spend: 43, risk: 27, compliance: 88 },
  { m: "Jun", spend: 46, risk: 25, compliance: 90 },
];

const geoData = [
  { name: "NA", value: 41 },
  { name: "EMEA", value: 33 },
  { name: "APAC", value: 18 },
  { name: "LATAM", value: 8 },
];

const riskDistribution = [
  { name: "Low", value: 54, color: "#10b981" },
  { name: "Medium", value: 31, color: "#f59e0b" },
  { name: "High", value: 11, color: "#ef4444" },
  { name: "Critical", value: 4, color: "#7f1d1d" },
];

const onboardingFunnel = [
  { stage: "Invited", value: 128 },
  { stage: "Evidence", value: 73 },
  { stage: "Review", value: 41 },
  { stage: "Approved", value: 29 },
];

export function DashboardHome() {
  const { t } = useTranslation();
  const role = useAuthStore((s) => s.user?.role ?? "client_admin");

  if (role === "super_admin" || role === "platform_admin") return <SuperAdminDashboard />;
  if (role === "viewer") return <ViewerDashboard />;
  return <ClientAdminDashboard title={t("dashboard.title")} subtitle={t("dashboard.subtitle")} />;
}

function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <DashboardHeader
        eyebrow="Platform Control"
        title="Global SaaS Operations"
        subtitle="Tenant, revenue, security, infrastructure, and AI governance telemetry across VertexLink Cloud."
        dark
        actions={["Override audit", "Incident war room", "Feature rollout"]}
      />
      <MetricGrid
        dark
        metrics={[
          ["Total tenants", "148", "+8.0%", "31 enterprise, 117 growth"],
          ["Active organizations", "4,812", "+12.4%", "2.1M supplier identities"],
          ["Platform revenue", "$15.2M", "+18.7%", "MRR run-rate"],
          ["AI usage cost", "$284K", "-6.1%", "Prompt cache savings"],
          ["System uptime", "99.992%", "SLA OK", "Multi-region healthy"],
          ["API requests", "1.84B", "+22%", "p95 184 ms"],
          ["AI token consumption", "52.1B", "+14%", "Guardrails active"],
          ["Security alerts", "9", "3 high", "2 require review"],
          ["Failed integrations", "17", "-4", "Auto-retries enabled"],
          ["Queue backlogs", "3", "Stable", "EU bank bridge"],
          ["Infra health", "97/100", "+2", "No hot shards"],
          ["Storage growth", "8.4 TB", "+11%", "Archive policy active"],
        ]}
      />
      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <ChartCard dark title="Revenue, Tenant Growth, and AI Usage" description="Revenue in USD millions; AI requests normalized.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={platformSeries}>
              <defs>
                <linearGradient id="platformRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.42} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis dataKey="m" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#1e293b", background: "#020617", color: "#e2e8f0" }} />
              <Area dataKey="revenue" stroke="#34d399" fill="url(#platformRevenue)" />
              <Line dataKey="ai" stroke="#38bdf8" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <AiPanel
          dark
          title="AI Governance Alerts"
          items={[
            "Prompt injection attempts increased 7% in supplier help flows for two tenants.",
            "Model confidence dipped on sanctions entity resolution in EU-West after data provider latency.",
            "Optimization recommends moving 18% of contract summaries to cached batch generation.",
            "Suspicious admin session pattern isolated; access policy simulation shows no tenant data exposure.",
          ]}
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard dark title="SLA Compliance" description="Critical service objectives by subsystem.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ k: "API", v: 99.99 }, { k: "AI", v: 99.94 }, { k: "Jobs", v: 99.91 }, { k: "Webhooks", v: 99.88 }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.18)" />
              <XAxis dataKey="k" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" domain={[99.7, 100]} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#1e293b", background: "#020617", color: "#e2e8f0" }} />
              <Bar dataKey="v" fill="#34d399" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard dark title="Geographic Tenants" description="Active tenant distribution.">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={geoData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86}>
                {geoData.map((entry, i) => <Cell key={entry.name} fill={["#34d399", "#38bdf8", "#a78bfa", "#f59e0b"][i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#1e293b", background: "#020617", color: "#e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <OpsFeed dark />
      </div>
    </div>
  );
}

function ClientAdminDashboard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="space-y-6">
      <DashboardHeader
        eyebrow="Procurement Intelligence"
        title={title}
        subtitle={subtitle}
        actions={["Create RFx", "Approve onboarding", "Run risk simulation"]}
      />
      <MetricGrid
        metrics={[
          ["Active vendors", "1,428", "+6.2%", "84 strategic suppliers"],
          ["Spend under management", "$684M", "+$42M", "92% addressable"],
          ["Contracts expiring", "36", "12 critical", "Next 90 days"],
          ["Verification backlog", "74", "-9%", "18 high priority"],
          ["Compliance health", "91%", "+4 pts", "ESG improved"],
          ["ESG exposure", "$128M", "7 gaps", "Tier-2 evidence needed"],
          ["Open RFx events", "18", "+5", "7 in evaluation"],
          ["Risk score trend", "36", "-3 pts", "Portfolio improving"],
          ["Vendor performance", "88%", "+2 pts", "SLA weighted"],
          ["Supplier concentration", "21%", "Watch", "Top category risk"],
          ["Open disputes", "11", "-3", "Finance queue"],
          ["Invoice delays", "27", "+6", "PO mismatch driver"],
        ]}
      />
      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <ChartCard title="Spend, Risk, and Compliance Overlay" description="Six-month operating view for procurement leadership.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={procurementSeries}>
              <defs>
                <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="m" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Area dataKey="spend" stroke="hsl(var(--primary))" fill="url(#spendFill)" />
              <Line dataKey="risk" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line dataKey="compliance" stroke="#10b981" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <AiPanel
          title="AI Procurement Insights"
          items={[
            "Three suppliers are likely to breach SLA due to delayed insurance renewals.",
            "Spend leakage detected in facilities services: $1.7M outside preferred catalog.",
            "Supplier concentration risk is rising in APAC semiconductors after two late shipments.",
            "Recommend fast-track approval for Northwind renewal; performance and ESG posture are strong.",
          ]}
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard title="Onboarding Funnel" description="Evidence collection through approval.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={onboardingFunnel}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="stage" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Risk Distribution" description="Vendor portfolio by normalized score.">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86}>
                {riskDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <OpsFeed />
      </div>
    </div>
  );
}

function ViewerDashboard() {
  return (
    <div className="space-y-6">
      <DashboardHeader
        eyebrow="Read-only Intelligence Center"
        title="Executive Vendor Health"
        subtitle="A simplified board-level view of spend, risk, compliance, contracts, and AI executive summaries."
        actions={["Export report", "Schedule digest", "Open audit view"]}
      />
      <MetricGrid
        metrics={[
          ["Executive KPIs", "92/100", "+3", "Composite health"],
          ["Spend overview", "$684M", "+8.4%", "YTD managed spend"],
          ["Risk summary", "25", "-4 pts", "Weighted portfolio risk"],
          ["Vendor health", "88%", "+2 pts", "SLA and quality"],
          ["Compliance snapshot", "91%", "+4 pts", "Evidence current"],
          ["AI executive summary", "5 alerts", "2 critical", "Read-only briefing"],
        ]}
      />
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Spend Trend" description="Monthly trend with risk heat overlay.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={viewerSeries}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="m" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Line dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line dataKey="risk" stroke="#f59e0b" strokeWidth={2} />
              <Line dataKey="compliance" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <AiPanel
          title="AI Executive Summary"
          items={[
            "Portfolio risk is improving, but logistics dependency remains a board-watch item.",
            "Compliance health is up 4 points after ESG evidence completion in manufacturing.",
            "Twelve contracts expire inside 90 days and require read-only executive awareness.",
          ]}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ExecutiveTile icon={Globe2} title="Regional Exposure" value="APAC 28%" text="Highest weighted risk comes from semiconductor and energy suppliers." />
        <ExecutiveTile icon={ShieldCheck} title="Audit Readiness" value="94%" text="Evidence packets are export-ready for all strategic vendors." />
        <ExecutiveTile icon={FileText} title="Contract Outlook" value="$72M" text="Renewals need owner confirmation this quarter." />
      </div>
    </div>
  );
}

function DashboardHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  dark,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  actions: (string | { label: string; href?: string; onClick?: () => void })[];
  dark?: boolean;
}) {
  const router = useRouter();

  const handleAction = (action: string | { label: string; href?: string; onClick?: () => void }) => {
    if (typeof action === "string") {
      // Map action strings to routes
      const actionMap: Record<string, string> = {
        "Create RFx": "/rfx/new",
        "Approve onboarding": "/onboarding",
        "Run risk simulation": "/risk",
        "Override audit": "/security/audit",
        "Incident war room": "/security/center",
        "Feature rollout": "/platform/flags",
        "Export report": "/spend?export=true",
        "Schedule digest": "#",
        "Open audit view": "/security/audit",
      };
      const href = actionMap[action];
      if (href && href !== "#") {
        router.push(href);
      }
    } else if (action.href) {
      router.push(action.href);
    } else if (action.onClick) {
      action.onClick();
    }
  };

  return (
    <div className={cn("relative overflow-hidden rounded-lg border p-5", dark ? "border-emerald-400/15 bg-slate-900/70" : "bg-card")}>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-4xl space-y-2">
          <Badge variant={dark ? "outline" : "secondary"} className="gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            {eyebrow}
          </Badge>
          <h1 className={cn("text-2xl font-semibold tracking-tight md:text-3xl", dark ? "text-white" : "")}>{title}</h1>
          <p className={cn("max-w-3xl text-sm", dark ? "text-slate-400" : "text-muted-foreground")}>{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {actions.map((action, i) => {
            const actionLabel = typeof action === "string" ? action : action.label;
            return (
              <Button
                key={actionLabel}
                variant={i === 0 ? "default" : "outline"}
                size="sm"
                onClick={() => handleAction(action)}
                className={cn(dark && i > 0 ? "border-white/15 bg-white/5 text-white hover:bg-white/10" : "")}
              >
                {actionLabel}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MetricGrid({ metrics, dark }: { metrics: [string, string, string, string][]; dark?: boolean }) {
  const router = useRouter();
  const icons = [Building2, DollarSign, FileText, Clock3, ShieldCheck, LeafIcon, Gavel, TrendingUp, CheckCircle2, Database, AlertTriangle, HeartPulse];

  const metricRoutes: Record<string, string> = {
    "Active vendors": "/vendors",
    "Spend under management": "/spend",
    "Contracts expiring": "/contracts",
    "Verification backlog": "/verification",
    "Compliance health": "/compliance",
    "ESG exposure": "/compliance",
    "Open RFx events": "/rfx",
    "Risk score trend": "/risk",
    "Vendor performance": "/vendors",
    "Supplier concentration": "/spend",
    "Open disputes": "/vendors",
    "Invoice delays": "/vendor/invoices",
    "System uptime": "/platform/dashboard",
    "Queue backlog": "/infrastructure/queues",
    "Prompt incidents": "/ai/incidents",
    "API p95": "/infrastructure/health",
    "Storage": "/infrastructure/storage",
    "Total tenants": "/platform/tenants",
    "Active organizations": "/platform/dashboard",
    "Platform revenue": "/platform/billing",
    "AI usage cost": "/ai/costs",
    "API requests": "/infrastructure/health",
    "AI token consumption": "/ai/usage",
    "Security alerts": "/security/center",
    "Failed integrations": "/infrastructure/webhooks",
    "Infra health": "/infrastructure/health",
    "Storage growth": "/infrastructure/storage",
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6">
      {metrics.map(([title, value, delta, hint], i) => {
        const Icon = icons[i % icons.length];
        const route = metricRoutes[title];
        return (
          <motion.div key={title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
            <div
              onClick={() => route && router.push(route)}
              className={cn("cursor-pointer transition-transform hover:scale-105", route ? "" : "cursor-default")}
            >
              <Card className={cn("h-full overflow-hidden", dark ? "border-white/10 bg-slate-900/70 text-slate-100" : "")}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className={cn("truncate text-xs font-medium", dark ? "text-slate-400" : "text-muted-foreground")}>{title}</p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
                    </div>
                    <div className={cn("rounded-md p-2", dark ? "bg-emerald-400/10 text-emerald-300" : "bg-primary/10 text-primary")}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Badge variant={delta.includes("-") || delta.includes("OK") || delta.includes("Stable") ? "success" : "secondary"} className="text-[10px]">
                      {delta}
                    </Badge>
                    <ArrowUpRight className={cn("h-3.5 w-3.5", dark ? "text-slate-500" : "text-muted-foreground")} />
                  </div>
                  <p className={cn("mt-2 truncate text-xs", dark ? "text-slate-500" : "text-muted-foreground")}>{hint}</p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function ChartCard({ title, description, children, dark }: { title: string; description: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Card className={cn("h-full", dark ? "border-white/10 bg-slate-900/70 text-slate-100" : "")}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className={cn(dark ? "text-slate-400" : "")}>{description}</CardDescription>
      </CardHeader>
      <CardContent className="h-80">{children}</CardContent>
    </Card>
  );
}

function AiPanel({ title, items, dark }: { title: string; items: string[]; dark?: boolean }) {
  return (
    <Card className={cn("h-full", dark ? "border-emerald-400/15 bg-slate-900/80 text-slate-100" : "border-primary/20 bg-primary/5")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Bot className={cn("h-4 w-4", dark ? "text-emerald-300" : "text-primary")} />
          {title}
        </CardTitle>
        <CardDescription className={cn(dark ? "text-slate-400" : "")}>Contextual recommendations generated for the active role.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item, index) => (
          <div key={item} className={cn("rounded-md border p-3 text-sm", dark ? "border-white/10 bg-white/5 text-slate-300" : "bg-background/70 text-muted-foreground")}>
            <div className="mb-2 flex items-center justify-between">
              <Badge variant={index < 2 ? "warning" : "secondary"} className="text-[10px]">AI-{index + 1}</Badge>
              <span className={cn("text-xs", dark ? "text-slate-500" : "text-muted-foreground")}>confidence {(91 - index * 4) / 100}</span>
            </div>
            {item}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function OpsFeed({ dark }: { dark?: boolean }) {
  const rows = [
    ["Approval", "Zenith Components tier uplift awaiting CFO approval", "12 min"],
    ["Audit", "Evidence packet generated for Helios Materials", "28 min"],
    ["Workflow", "RFx evaluation rule changed by Procurement Ops", "1 hr"],
    ["AI", "Contract clause deviation found in data residency addendum", "2 hr"],
  ];
  return (
    <Card className={cn("h-full", dark ? "border-white/10 bg-slate-900/70 text-slate-100" : "")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Radio className="h-4 w-4" />
          Live Activity
        </CardTitle>
        <CardDescription className={cn(dark ? "text-slate-400" : "")}>Audit-safe event stream.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map(([type, body, time]) => (
          <div key={body} className="flex gap-3">
            <div className={cn("mt-1 h-2.5 w-2.5 rounded-full", dark ? "bg-emerald-300" : "bg-primary")} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="text-[10px]">{type}</Badge>
                <span className={cn("text-xs", dark ? "text-slate-500" : "text-muted-foreground")}>{time}</span>
              </div>
              <p className={cn("mt-1 text-sm", dark ? "text-slate-300" : "text-muted-foreground")}>{body}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ExecutiveTile({ icon: Icon, title, value, text }: { icon: typeof Globe2; title: string; value: string; text: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-2 text-3xl font-semibold">{value}</p>
          </div>
          <div className="rounded-md bg-primary/10 p-2 text-primary">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <Separator className="my-4" />
        <p className="text-sm text-muted-foreground">{text}</p>
        <Progress value={Number.parseInt(value) || 72} className="mt-4" />
      </CardContent>
    </Card>
  );
}

function LeafIcon(props: ComponentProps<typeof Database>) {
  return <Workflow {...props} />;
}
