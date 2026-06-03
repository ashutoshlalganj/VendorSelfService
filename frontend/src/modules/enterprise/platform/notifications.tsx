"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Bell
} from "lucide-react";
import { useMemo,useState } from "react";
import { toast } from "sonner";
import {
notificationRows
} from "./platform-data";

export function PlatformNotifications({ module }: { module: EnterpriseModule }) {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [hideLow, setHideLow] = useState(false);

  const filteredAlerts = useMemo(
    () => notificationRows.filter((alert) => !hideLow || alert.severity !== "Low"),
    [hideLow],
  );

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Bell className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button onClick={() => toast.success("Broadcast alert issued")}>Broadcast alert</Button>
            <Button variant="outline" onClick={() => setHideLow((prev) => !prev)}>{hideLow ? "Show low" : "Hide low"}</Button>
            <Button variant="outline" onClick={() => toast.success("Notification rules updated")}>Rules</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        {[
          { label: "Security", value: 12, color: "destructive" },
          { label: "Deployment", value: 8, color: "warning" },
          { label: "Billing", value: 5, color: "secondary" },
        ].map((card) => (
          <Card key={card.label} className="border-slate-200/70 bg-white text-slate-950">
            <CardContent>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">{card.label}</p>
              <p className="mt-4 text-3xl font-semibold">{card.value}</p>
              <Badge variant={card.color as "destructive" | "warning" | "secondary"} className="mt-4">Open</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Alert stream</CardTitle>
          <CardDescription className="text-slate-600">Click an alert to open the incident workflow drawer.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredAlerts.map((alert) => (
            <button key={alert.id} type="button" onClick={() => setSelectedAlert(alert.id)} className="w-full rounded-3xl border border-slate-200/70 p-4 text-left hover:border-slate-300">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{alert.type}</p>
                  <p className="text-xs text-slate-600">{alert.message}</p>
                </div>
                <Badge variant={alert.severity === "High" ? "destructive" : alert.severity === "Medium" ? "warning" : "secondary"}>{alert.severity}</Badge>
              </div>
              <p className="mt-3 text-xs text-slate-600">{alert.id} · {alert.time}</p>
            </button>
          ))}
        </CardContent>
      </Card>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">AI-generated summaries</CardTitle>
          <CardDescription className="text-slate-600">Summaries of alerts, incidents, and operational impact.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          {[
            "AI identifies a security alert cluster in EMEA requiring follow-up.",
            "Deployment warnings are consistent with queued canary rollouts and do not yet exceed risk thresholds.",
            "Billing retries are affecting two enterprise tenants with high AI spend.",
          ].map((summary) => (
            <div key={summary} className="rounded-3xl border border-slate-200/70 p-4">{summary}</div>
          ))}
        </CardContent>
      </Card>

      <Sheet open={!!selectedAlert} onOpenChange={(open) => !open && setSelectedAlert(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedAlert}</SheetTitle>
            <SheetDescription>Incident workflow and alert detail summary.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Review the operational impact and escalate the alert to security, infrastructure, or billing depending on its category.</p>
            <Button onClick={() => toast.success("Escalation completed")}>Escalate alert</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
