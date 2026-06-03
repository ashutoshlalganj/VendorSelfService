"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "@/components/ui/table";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Wifi
} from "lucide-react";
import { useState } from "react";
import {
Area,
AreaChart,
CartesianGrid,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis
} from "recharts";
import { toast } from "sonner";
import {
usageSeries
} from "./platform-data";

export function PlatformUsage({ module }: { module: EnterpriseModule }) {
  const [windowRange, setWindowRange] = useState("1h");
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Wifi className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['1h','6h','24h'].map((window) => (
              <Button key={window} variant={windowRange === window ? "default" : "outline"} size="sm" onClick={() => setWindowRange(window)}>{window}</Button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Telemetry stream</CardTitle>
            <CardDescription className="text-slate-600">Real-time API traffic, bandwidth, and token consumption.</CardDescription>
          </CardHeader>
          <CardContent className="h-[420px] p-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageSeries} onClick={(event) => event?.activeLabel && setSelectedPath(String(event.activeLabel))}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
                <XAxis dataKey="time" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#334155", background: "#020617", color: "#e2e8f0" }} />
                <Area type="monotone" dataKey="api" stroke="#38bdf8" fill="#38bdf833" />
                <Area type="monotone" dataKey="bandwidth" stroke="#14b8a6" fill="#14b8a633" />
                <Area type="monotone" dataKey="tokens" stroke="#a78bfa" fill="#a78bfa33" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Edge region performance</CardTitle>
            <CardDescription className="text-slate-600">Latency and success rates by edge region.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { region: "US-East", metric: "120ms", success: "99.8%" },
              { region: "EU-West", metric: "138ms", success: "99.6%" },
              { region: "APAC", metric: "154ms", success: "99.5%" },
            ].map((item) => (
              <div key={item.region} className="rounded-3xl border border-slate-200/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.region}</p>
                  <Badge variant="secondary">{item.success}</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-600">Avg latency {item.metric}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Top request paths</CardTitle>
          <CardDescription className="text-slate-600">Filtered by the observed time window.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Path</TableHead>
                <TableHead>Requests</TableHead>
                <TableHead>Failure rate</TableHead>
                <TableHead>Avg latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["/api/v1/tenants", "8.4K", "0.6%", "112ms"],
                ["/api/v1/rfx/submit", "6.1K", "1.1%", "138ms"],
                ["/api/v1/models/eval", "4.2K", "0.8%", "162ms"],
                ["/api/v1/webhooks", "3.9K", "0.9%", "128ms"],
              ].map(([path, requests, failure, latency]) => (
                <TableRow key={path} className="hover:bg-white cursor-pointer" onClick={() => setSelectedPath(path as string)}>
                  <TableCell>{path}</TableCell>
                  <TableCell>{requests}</TableCell>
                  <TableCell>{failure}</TableCell>
                  <TableCell>{latency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={!!selectedPath} onOpenChange={(open) => !open && setSelectedPath(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedPath}</SheetTitle>
            <SheetDescription>Request path analytics profile and tracing workflow.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Path {selectedPath} is experiencing normal traffic for the selected window. Review trace logs or open a diagnostics inquiry for deeper analysis.</p>
            <Button onClick={() => toast.success("Diagnostics inquiry created")}>Open diagnostics</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
