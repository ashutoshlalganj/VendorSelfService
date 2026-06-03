"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Zap
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
exposureRates,
flagRows
} from "./platform-data";

export function PlatformFlags({ module }: { module: EnterpriseModule }) {
  const [selectedFlag, setSelectedFlag] = useState<string | null>(null);
  const [rollouts, setRollouts] = useState(flagRows.map((flag) => ({ ...flag, active: true })));

  const toggleFlag = (name: string) => {
    setRollouts((current) => current.map((flag) => (flag.name === name ? { ...flag, active: !flag.active } : flag)));
    toast.success(`${name} ${rollouts.find((flag) => flag.name === name)?.active ? "paused" : "resumed"}`);
  };

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Zap className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button onClick={() => toast.success("New feature rollout created")}>Create flag</Button>
            <Button variant="outline" onClick={() => toast.success("Simulation activated")}>Simulation mode</Button>
            <Button variant="outline" onClick={() => toast.success("Rollback initiated")}>Rollback</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Rollout timeline</CardTitle>
            <CardDescription className="text-slate-600">Stage-based feature rollout with tenant exposure controls.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rollouts.map((flag) => (
              <button key={flag.name} type="button" className="w-full rounded-3xl border border-slate-200/70 p-4 text-left hover:border-slate-300" onClick={() => setSelectedFlag(flag.name)}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{flag.name}</p>
                    <p className="text-xs text-slate-600">{flag.state} · {flag.tenants} tenants</p>
                  </div>
                  <Badge variant={flag.rollout > 70 ? "success" : "warning"}>{flag.rollout}%</Badge>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="border-slate-200/70 bg-white text-slate-950">
          <CardHeader>
            <CardTitle className="text-base">Tenant exposure map</CardTitle>
            <CardDescription className="text-slate-600">Region and tenant reach for each feature rollout.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {['NA','EMEA','APAC','LATAM'].map((region) => (
              <div key={region} className="rounded-3xl border border-slate-200/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{region}</p>
                  <Badge variant="secondary">{exposureRates[region]}%</Badge>
                </div>
                <p className="mt-2 text-xs text-slate-600">Feature-enabled tenant exposure and preview rollout readiness.</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl border border-slate-200/70 bg-white p-5">
        <CardHeader>
          <CardTitle className="text-base">Live rollout controls</CardTitle>
          <CardDescription className="text-slate-600">Toggle flags and preview rollouts in one console.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {rollouts.map((flag) => (
            <div key={flag.name} className="flex flex-col gap-3 rounded-3xl border border-slate-200/70 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{flag.name}</p>
                <p className="text-xs text-slate-600">{flag.tenants} tenant exposure</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={flag.state === "Beta" ? "warning" : "secondary"}>{flag.state}</Badge>
                <Button size="sm" variant="outline" onClick={() => toggleFlag(flag.name)}>
                  {flag.active ? "Pause" : "Resume"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Sheet open={!!selectedFlag} onOpenChange={(open) => !open && setSelectedFlag(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedFlag}</SheetTitle>
            <SheetDescription>Flag rollout detail pane with tenant targeting and history.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Inspect rollout progress, active tenant segments, and staged deployment metrics.</p>
            <Button onClick={() => toast.success("Preview rollout generated")}>Preview rollout</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
