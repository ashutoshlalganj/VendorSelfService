"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "@/components/ui/table";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Globe2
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
modelRows
} from "./platform-data";

export function PlatformModels({ module }: { module: EnterpriseModule }) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [safetyMode, setSafetyMode] = useState(true);

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Globe2 className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button onClick={() => toast.success("Model evaluation workflow started")}>Run eval</Button>
            <Button variant="outline" onClick={() => toast.success("Safety report generated")}>Safety report</Button>
            <Button variant={safetyMode ? "default" : "outline"} onClick={() => setSafetyMode(!safetyMode)}>{safetyMode ? "Safety on" : "Safety off"}</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {modelRows.map((model) => (
          <button key={model.name} type="button" onClick={() => setSelectedModel(model.name)} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 text-left hover:border-slate-300">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{model.name}</h2>
                <p className="text-xs text-slate-600">Latency {model.latency}</p>
              </div>
              <Badge variant={model.hallucinations === "0.8%" ? "success" : "warning"}>{model.hallucinations} hallucinations</Badge>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <div className="flex items-center justify-between"><span>Confidence</span><span>{model.confidence}</span></div>
              <div className="flex items-center justify-between"><span>Drift</span><span>{model.drift}</span></div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Hallucination heatmap</CardTitle>
            <CardDescription className="text-slate-600">Model risk distribution across production workloads.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 grid-cols-2">
            {[
              { label: "Low risk", value: 68 },
              { label: "Medium risk", value: 22 },
              { label: "High risk", value: 8 },
              { label: "Critical", value: 2 },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-slate-200/70 p-4">
                <p className="text-xs text-slate-600">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold">{item.value}%</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Token efficiency</CardTitle>
            <CardDescription className="text-slate-600">Cost and latency per model invocation.</CardDescription>
          </CardHeader>
          <CardContent className="h-80 p-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ label: "Mon", value: 82 }, { label: "Tue", value: 75 }, { label: "Wed", value: 88 }, { label: "Thu", value: 93 }, { label: "Fri", value: 89 }, { label: "Sat", value: 94 }]}> 
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#334155", background: "#020617", color: "#e2e8f0" }} />
                <Area type="monotone" dataKey="value" stroke="#14b8a6" fill="#14b8a633" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Model registry</CardTitle>
          <CardDescription className="text-slate-600">Active models, drift, confidence, and safety posture.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Model</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Drift</TableHead>
                <TableHead>Halluc.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {modelRows.map((row) => (
                <TableRow key={row.name} className="hover:bg-white cursor-pointer" onClick={() => setSelectedModel(row.name)}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.confidence}</TableCell>
                  <TableCell>{row.latency}</TableCell>
                  <TableCell>{row.drift}</TableCell>
                  <TableCell>{row.hallucinations}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={!!selectedModel} onOpenChange={(open) => !open && setSelectedModel(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedModel}</SheetTitle>
            <SheetDescription>Review model confidence, latency, and safety workflows.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Selected model details and risk assessment. Use this view to initiate evaluation, toggle safety mode, or export a governance report.</p>
            <Button onClick={() => toast.success("Model evaluation triggered")}>Trigger evaluation</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
