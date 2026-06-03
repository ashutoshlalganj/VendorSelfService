"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Bot, FileWarning, ShieldAlert } from "lucide-react";
import { getAiIncident } from "@/data/enterprise-modules";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function AiIncidentPage() {
  const router = useRouter();
  const { incidentId } = useParams<{ incidentId: string }>();
  const incident = getAiIncident(incidentId);
  return (
    <ProtectedRoute permission="platform.view">
      <div className="space-y-5 text-slate-100">
        <div className="rounded-lg border border-teal-400/15 bg-slate-900/80 p-5">
          <Button variant="outline" className="mb-4 border-white/15 bg-white/5 text-white hover:bg-white/10" onClick={() => router.push("/ai/incidents")}>
            <ArrowLeft className="h-4 w-4" />
            Incident logs
          </Button>
          <Badge variant="destructive">{incident.risk}</Badge>
          <h1 className="mt-3 text-3xl font-semibold">{incident.name}</h1>
          <p className="mt-1 text-sm text-slate-400">Hallucination reports, moderation failures, prompt injection evidence, timeline, and mitigation workflow.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Threat score", "94", ShieldAlert],
            ["Model confidence", "0.61", Bot],
            ["Evidence items", "28", FileWarning],
          ].map(([label, value, Icon]) => (
            <Card key={label as string}>
              <CardContent className="p-5">
                <Icon className="h-5 w-5 text-primary" />
                <p className="mt-4 text-sm text-muted-foreground">{label as string}</p>
                <p className="mt-1 text-3xl font-semibold">{value as string}</p>
                <Progress value={Number.parseFloat(value as string) || 61} className="mt-4" />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Incident timeline</CardTitle>
            <CardDescription>Every timeline event has a working mitigation action.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Prompt received", "Guardrail triggered", "Low-confidence decision isolated", "Tenant notification drafted", "Mitigation pending approval"].map((event) => (
              <button key={event} onClick={() => toast.success(`${event} evidence opened`)} className="block w-full rounded-md border p-3 text-start hover:bg-muted/50">
                <p className="font-medium">{event}</p>
                <p className="text-xs text-muted-foreground">Open evidence, actor trace, prompt snippet, and response fingerprint.</p>
              </button>
            ))}
            <Button onClick={() => toast.success("Mitigation workflow completed")}>Approve mitigation</Button>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
