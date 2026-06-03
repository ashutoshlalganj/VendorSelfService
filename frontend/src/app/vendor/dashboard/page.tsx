"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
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
  AlertTriangle,
  Banknote,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  Gavel,
  MessageSquare,
  PackageCheck,
  ReceiptText,
  Sparkles,
  Truck,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";
import { vendorPortalAnnouncements, vendorPortalMessages, vendorPortalRfxInvites } from "@/data/vendor-portal";

const invoiceTrend = [
  { month: "Jan", submitted: 5, approved: 4, paid: 3 },
  { month: "Feb", submitted: 7, approved: 5, paid: 4 },
  { month: "Mar", submitted: 6, approved: 6, paid: 5 },
  { month: "Apr", submitted: 9, approved: 7, paid: 6 },
  { month: "May", submitted: 8, approved: 6, paid: 5 },
  { month: "Jun", submitted: 10, approved: 8, paid: 7 },
];

const rfxData = [
  { stage: "Invited", value: 7 },
  { stage: "Accepted", value: 5 },
  { stage: "Draft", value: 3 },
  { stage: "Submitted", value: 2 },
];

const vendorScore = [
  { m: "Jan", score: 84, sla: 91 },
  { m: "Feb", score: 86, sla: 90 },
  { m: "Mar", score: 85, sla: 92 },
  { m: "Apr", score: 88, sla: 94 },
  { m: "May", score: 87, sla: 93 },
  { m: "Jun", score: 90, sla: 95 },
];

const tasks = [
  ["Invoice issue", "Resolve disputed invoice INV-77912", "High", "/vendor/invoices"],
  ["Compliance", "Upload renewed cyber insurance certificate", "Due 6d", "/vendor/compliance"],
  ["Shipment", "Submit ASN for PO-99102 before carrier pickup", "Today", "/vendor/asn"],
  ["RFx", "Complete pricing worksheet for RFQ-044", "2d", "/vendor/bids"],
  ["Profile", "Confirm beneficial ownership attestation", "Open", "/vendor/profile"],
];

const metricCards = [
  { title: "Pending tasks", value: "7", hint: "3 due this week", icon: CheckCircle2 },
  { title: "Invoice status", value: "4 open", hint: "$190K pending", icon: ReceiptText },
  { title: "Compliance expiry", value: "2", hint: "Insurance and ESG", icon: FileCheck2 },
  { title: "RFx invitations", value: "3", hint: "1 recommended by AI", icon: Gavel },
  { title: "Open disputes", value: "1", hint: "Customer review", icon: AlertTriangle },
  { title: "Delivery SLA", value: "95%", hint: "+2 pts", icon: Truck },
  { title: "Performance score", value: "90", hint: "Preferred tier", icon: PackageCheck },
  { title: "Missing documents", value: "2", hint: "Blocks RFQ-044", icon: FileText },
  { title: "Purchase orders", value: "14", hint: "$1.8M open", icon: Banknote },
  { title: "Open approvals", value: "3", hint: "Catalog and ASN", icon: Clock3 },
  { title: "Messages", value: "5", hint: "2 unread", icon: MessageSquare },
  { title: "Payment holds", value: "1", hint: "ASN dependent", icon: AlertTriangle },
];

export default function VendorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <Badge variant="secondary" className="w-fit gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            Supplier Self-Service Workspace
          </Badge>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Vendor dashboard</h1>
            <p className="max-w-3xl text-sm text-muted-foreground">
              Your operational workspace for invoices, purchase orders, RFx collaboration, compliance evidence, and customer communication.
            </p>
          </div>
          <AiSummaryCard title="AI assistant for your account" className="max-w-4xl">
            Payment forecast is healthy for approved invoices, but one dispute and one missing ASN can delay the next release cycle. Upload the renewed insurance certificate before the RFQ-044 compliance gate closes.
          </AiSummaryCard>
        </div>
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">Payment forecast</CardTitle>
            <CardDescription>Expected clearing across approved and matched invoices.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">$412,600</p>
            <p className="mt-1 text-sm text-muted-foreground">Next 30 days, confidence 0.91</p>
            <Progress value={74} className="mt-4" />
            <Button asChild size="sm" className="mt-4">
              <Link href="/vendor/payments">Open payments</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6">
        {metricCards.map(({ title, value, hint, icon: Icon }, index) => (
          <motion.div key={title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }}>
            <Card className="h-full">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{title}</p>
                    <p className="mt-2 text-2xl font-semibold">{value}</p>
                  </div>
                  <div className="rounded-md bg-primary/10 p-2 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{hint}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Invoice Processing Trend" description="Submitted, approved, and paid invoices.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={invoiceTrend}>
              <defs>
                <linearGradient id="vendorPaid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Area type="monotone" dataKey="paid" stroke="hsl(var(--primary))" fill="url(#vendorPaid)" />
              <Line type="monotone" dataKey="approved" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="submitted" stroke="#f59e0b" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Priority actions</CardTitle>
            <CardDescription>Task-driven supplier workspace with direct links.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.map(([type, text, due, href]) => (
              <Link key={text} href={href} className="block rounded-md border p-3 transition-colors hover:bg-muted/50">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant={type === "Invoice issue" ? "warning" : "secondary"}>{type}</Badge>
                  <span className="text-xs text-muted-foreground">{due}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard title="RFx Participation" description="Invitation to submitted response funnel.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rfxData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="stage" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Vendor Score Trend" description="Customer score and delivery SLA.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={vendorScore}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
              <XAxis dataKey="m" tickLine={false} axisLine={false} />
              <YAxis domain={[70, 100]} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Line dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line dataKey="sla" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              AI guidance
            </CardTitle>
            <CardDescription>Context-aware assistance for supplier operations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Invoice issue detection found a tax code mismatch on INV-77912; correct it before resubmission.</p>
            <p>RFx recommendation: submit an alternate freight lane for RFQ-044 to improve scoring.</p>
            <p>Compliance guidance: attach both policy certificate and coverage schedule for insurance evidence.</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Latest messages</CardTitle>
            <CardDescription>Recent secure threads from Acme procurement.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            {vendorPortalMessages.slice(0, 4).map((message) => (
              <div key={message.id} className="rounded-md border p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-foreground">{message.with}</p>
                  {message.unread ? <Badge variant="secondary">Unread</Badge> : null}
                </div>
                <p className="mt-1 truncate">{message.preview}</p>
                <p className="mt-2 text-xs">{message.when}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Announcements and RFx notices</CardTitle>
            <CardDescription>Policy alerts, sourcing notices, and customer updates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            {vendorPortalAnnouncements.map((announcement) => (
              <div key={announcement.id} className="rounded-md border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-foreground">{announcement.title}</p>
                  <Badge variant="outline">{announcement.category}</Badge>
                </div>
                <p className="mt-1">{announcement.body}</p>
              </div>
            ))}
            <Separator />
            <p>{vendorPortalRfxInvites.length} RFx invitations are currently visible in your workspace.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ChartCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="h-72">{children}</CardContent>
    </Card>
  );
}
