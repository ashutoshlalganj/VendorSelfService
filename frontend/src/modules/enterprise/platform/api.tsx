"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Code2
} from "lucide-react";
import { useState } from "react";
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
apiKeys
} from "./platform-data";

export function PlatformApi({ module }: { module: EnterpriseModule }) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [logFilter, setLogFilter] = useState("All");

  const webhookLogs = [
    { id: "WH-111", event: "Payment update", status: "Delivered", latency: "120ms" },
    { id: "WH-114", event: "Tenant sync", status: "Retry", latency: "310ms" },
    { id: "WH-119", event: "Audit event", status: "Failed", latency: "520ms" },
  ];

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Code2 className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => toast.success("Create key workflow started")}>Create key</Button>
            <Button variant="outline" onClick={() => toast.success("Secret rotation initiated")}>Rotate secret</Button>
            <Button variant="outline" onClick={() => toast.success("Traffic monitor opened")}>Monitor traffic</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Active API keys</CardTitle>
            <CardDescription className="text-slate-600">Keys are rotated automatically with token health monitoring.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {apiKeys.map((key) => (
              <button key={key.name} type="button" onClick={() => setSelectedKey(key.name)} className="w-full rounded-3xl border border-slate-200/70 p-4 text-left hover:border-slate-300">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{key.name}</p>
                    <p className="text-xs text-slate-600">{key.created}</p>
                  </div>
                  <Badge variant={key.status === "Active" ? "success" : "warning"}>{key.status}</Badge>
                </div>
                <p className="mt-3 text-xs text-slate-600">Usage: {key.usage}</p>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Webhook request trace</CardTitle>
            <CardDescription className="text-slate-600">Recent deliveries, latency, and retry status.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {['All','Delivered','Retry','Failed'].map((filter) => (
                <Button key={filter} variant={logFilter === filter ? "default" : "outline"} size="sm" onClick={() => setLogFilter(filter)}>{filter}</Button>
              ))}
            </div>
            <div className="rounded-3xl border border-slate-200/70 p-3 text-sm text-slate-300">
              {webhookLogs.filter((item) => logFilter === "All" || item.status === logFilter).map((log) => (
                <div key={log.id} className="mb-3 rounded-2xl border border-slate-200/70 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{log.event}</p>
                    <Badge variant={log.status === "Failed" ? "destructive" : log.status === "Retry" ? "warning" : "success"}>{log.status}</Badge>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">{log.id} · {log.latency}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Endpoint analytics</CardTitle>
          <CardDescription className="text-slate-600">Request distribution, failure zones, and authorization latency.</CardDescription>
        </CardHeader>
        <CardContent className="h-80 p-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ endpoint: "/login", value: 84 }, { endpoint: "/sync", value: 57 }, { endpoint: "/webhook", value: 93 }, { endpoint: "/model", value: 72 }]}> 
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
              <XAxis dataKey="endpoint" tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#334155", background: "#020617", color: "#e2e8f0" }} />
              <Bar dataKey="value" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Sheet open={!!selectedKey} onOpenChange={(open) => !open && setSelectedKey(null)}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>{selectedKey}</SheetTitle>
            <SheetDescription>Key operations, usage, and rotation workflow.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Review the selected key for audit compliance, rotate secrets, revoke access, or attach tenant scopes.</p>
            <Button onClick={() => toast.success("Key revoked")}>Revoke key</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
