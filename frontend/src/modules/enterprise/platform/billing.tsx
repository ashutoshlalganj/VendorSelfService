"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Building2
} from "lucide-react";
import {
Bar,
BarChart,
CartesianGrid,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis
} from "recharts";
import { toast } from "sonner";
import {
billingTrends,
regionStatuses
} from "./platform-data";

export function PlatformBilling({ module }: { module: EnterpriseModule }) {
  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Building2 className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button onClick={() => toast.success("Invoice export queued")}>Export invoices</Button>
            <Button variant="outline" onClick={() => toast.success("Payment retry workflow initiated")}>Retry payments</Button>
            <Button onClick={() => toast.success("Forecast updated")}>Forecast</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        {[
          { label: "MRR", value: "$2.1M", note: "+12% MoM" },
          { label: "ARR", value: "$25.6M", note: "+14% YoY" },
          { label: "Failed payments", value: "7", note: "Retry queue" },
        ].map((card) => (
          <Card key={card.label} className="border-slate-200/70 bg-white text-slate-950">
            <CardContent>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">{card.label}</p>
              <p className="mt-4 text-3xl font-semibold">{card.value}</p>
              <p className="mt-2 text-sm text-slate-600">{card.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Revenue waterfall</CardTitle>
          <CardDescription className="text-slate-600">Net new, expansions, churn, and adjustments for the last six months.</CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={billingTrends}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#334155", background: "#020617", color: "#e2e8f0" }} />
              <Bar dataKey="value" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Churn analytics</CardTitle>
            <CardDescription className="text-slate-600">Potential downgrade and payment failure clusters.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { metric: "At-risk tenants", value: "18", summary: "AI predicts downgrade probability > 45%." },
              { metric: "Failed gateways", value: "3", summary: "High-rate retries in APAC payment nodes." },
              { metric: "Renewals due", value: "12", summary: "Enterprise contracts expire in 60 days." },
            ].map((item) => (
              <div key={item.metric} className="rounded-3xl border border-slate-200/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600">{item.metric}</p>
                <p className="mt-3 text-2xl font-semibold">{item.value}</p>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Revenue geography</CardTitle>
            <CardDescription className="text-slate-600">Regional expansion and license revenue mix.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {regionStatuses.map((region) => (
              <div key={region.region} className="rounded-3xl border border-slate-200/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{region.region}</p>
                    <p className="text-xs text-slate-600">{region.tenants} tenants</p>
                  </div>
                  <Badge variant={region.status === "Healthy" ? "success" : "warning"}>{region.status}</Badge>
                </div>
                <Progress value={Number(region.uptime.slice(0, 5))} className="mt-3" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
