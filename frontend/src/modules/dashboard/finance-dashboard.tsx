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
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Banknote,
  CircleDollarSign,
  ReceiptText,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { financeInvoices, financeRevenueSeries, financeSubscriptions } from "@/data/enterprise-seed";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const cashflow = [
  { m: "Jan", inflow: 42, outflow: 31, net: 11 },
  { m: "Feb", inflow: 48, outflow: 33, net: 15 },
  { m: "Mar", inflow: 51, outflow: 36, net: 15 },
  { m: "Apr", inflow: 55, outflow: 38, net: 17 },
  { m: "May", inflow: 58, outflow: 34, net: 24 },
  { m: "Jun", inflow: 62, outflow: 37, net: 25 },
];

export function FinanceDashboard() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-sm dark:border-emerald-500/20 dark:from-emerald-950/40 dark:via-slate-950 dark:to-slate-950">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Finance control tower
            </Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Revenue, billing & spend governance</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              MRR analytics, invoice operations, payment holds, subscription health, and procurement spend exposure — built for CFO and AP teams.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => router.push("/spend")}>Spend analytics</Button>
            <Button variant="outline" onClick={() => toast.success("QBR export queued")}>
              Export QBR pack
            </Button>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6">
        {(
          [
            ["MRR", "$15.2M", "+18.7%", CircleDollarSign, "/platform/billing"],
            ["Collected (30d)", "$42.8M", "+9.1%", Wallet, "/spend"],
            ["Open invoices", "284", "41 overdue", ReceiptText, "/contracts"],
            ["Payment holds", "17", "$3.2M", Banknote, "/spend"],
            ["Failed charges", "12", "-4 vs LW", TrendingDown, "/platform/billing"],
            ["Discount leakage", "$1.1M", "AI flagged", TrendingUp, "/spend"],
          ] as [string, string, string, LucideIcon, string][]
        ).map(([title, value, delta, Icon, href], i) => (
          <motion.div key={`finance-kpi-${i}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <button type="button" onClick={() => router.push(href)} className="w-full text-left">
              <Card className="h-full border-emerald-100 transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-500/15">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">{title}</p>
                      <p className="mt-2 text-2xl font-semibold">{value}</p>
                    </div>
                    <span className="rounded-md bg-emerald-500/10 p-2 text-emerald-600 dark:text-emerald-300">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{delta}</p>
                </CardContent>
              </Card>
            </button>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Revenue & subscription trajectory</CardTitle>
            <CardDescription>Enterprise plan mix, expansion, and churn-adjusted MRR.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={financeRevenueSeries}
                onClick={(e) => e?.activeLabel && router.push("/platform/billing")}
              >
                <defs>
                  <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area dataKey="mrr" stroke="#059669" fill="url(#mrrFill)" />
                <Line dataKey="expansion" stroke="#2563eb" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-emerald-950 text-emerald-50 dark:border-emerald-500/20">
          <CardHeader>
            <CardTitle className="text-emerald-50">Treasury AI brief</CardTitle>
            <CardDescription className="text-emerald-200/80">Automated collections and leakage detection.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              "3 strategic suppliers exceed 45-day DSO — recommend early-pay discount program.",
              "Subscription upgrade pipeline projects +$1.4M MRR if Q3 renewals close on schedule.",
              "Detected $420K duplicate PO match holds blocking AP release — route to procurement.",
            ].map((line) => (
              <button
                key={line}
                type="button"
                onClick={() => toast.message("AI recommendation opened")}
                className="w-full rounded-lg border border-emerald-500/20 bg-emerald-900/50 p-3 text-left hover:bg-emerald-900/70"
              >
                {line}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Cashflow composition</CardTitle>
            <CardDescription>Inflow vs outflow by month ($M).</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflow}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="m" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="inflow" fill="#059669" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outflow" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Plan distribution</CardTitle>
            <CardDescription>Active tenant subscriptions by tier.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {financeSubscriptions.map((plan) => (
              <button
                key={plan.tier}
                type="button"
                onClick={() => router.push("/platform/plans")}
                className="w-full rounded-lg border p-3 text-left hover:bg-muted/40"
              >
                <div className="flex justify-between text-sm font-medium">
                  <span>{plan.tier}</span>
                  <span>{plan.tenants} tenants</span>
                </div>
                <Progress value={plan.share} className="mt-2" />
                <p className="mt-1 text-xs text-muted-foreground">{formatCurrency(plan.arr)} ARR</p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Invoice operations queue</CardTitle>
            <CardDescription>High-value invoices with match status, holds, and dispute flags.</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/contracts">
              View contracts <ArrowUpRight className="ms-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {financeInvoices.map((inv) => (
                <TableRow
                  key={inv.id}
                  className="cursor-pointer hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30"
                  onClick={() => {
                    toast.success(`${inv.id} opened in invoice workspace`);
                    router.push("/spend");
                  }}
                >
                  <TableCell className="font-medium">{inv.id}</TableCell>
                  <TableCell>{inv.vendor}</TableCell>
                  <TableCell>{formatCurrency(inv.amount)}</TableCell>
                  <TableCell>
                    <Badge variant={inv.status === "Overdue" ? "destructive" : inv.status === "Hold" ? "warning" : "secondary"}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{inv.due}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
