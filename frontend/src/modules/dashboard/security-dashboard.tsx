"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { AlertTriangle, Fingerprint, Globe2, KeyRound, ShieldAlert, ShieldCheck, Swords } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { securityIncidents, securitySessions, threatHeatmap } from "@/data/enterprise-seed";
import { toast } from "sonner";

const loginAnomalies = [
  { h: "00", attempts: 12, blocked: 8 },
  { h: "04", attempts: 6, blocked: 4 },
  { h: "08", attempts: 89, blocked: 11 },
  { h: "12", attempts: 142, blocked: 19 },
  { h: "16", attempts: 118, blocked: 24 },
  { h: "20", attempts: 76, blocked: 31 },
];

export function SecurityDashboard() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-amber-500/25 bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950/30 p-6 text-amber-50 shadow-lg">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-amber-400/40 bg-amber-500/10 text-amber-200">
              <Swords className="h-3.5 w-3.5" />
              Cyber defense command
            </Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Threat intelligence & identity posture</h1>
            <p className="mt-2 text-sm text-amber-100/70">
              Live suspicious sessions, MFA coverage, attack heatmaps, incident timelines, and policy enforcement — separate from platform FinOps telemetry.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="bg-amber-500 text-stone-950 hover:bg-amber-400" onClick={() => router.push("/security/center")}>
              Security center
            </Button>
            <Button variant="outline" className="border-amber-500/30 text-amber-100 hover:bg-amber-500/10" onClick={() => router.push("/security/threats")}>
              Threat map
            </Button>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6">
        {([
          ["Security score", "87/100", "+2", ShieldCheck, "/security/center"],
          ["Active threats", "9", "3 critical", ShieldAlert, "/security/threats"],
          ["Suspicious sessions", "14", "5 geo anomalies", Globe2, "/security/sessions"],
          ["MFA coverage", "94.2%", "+1.1%", Fingerprint, "/security/sso"],
          ["Failed auth (24h)", "1,284", "-8%", KeyRound, "/security/audit"],
          ["Policy violations", "6", "2 escalated", AlertTriangle, "/security/policies"],
        ] as const).map(([title, value, delta, Icon, href], i) => (
          <motion.div key={title as string} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <button type="button" onClick={() => router.push(href)} className="w-full text-left">
              <Card className="h-full border-amber-500/20 bg-stone-900/80 text-amber-50">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-amber-200/60">{title}</p>
                      <p className="mt-2 text-2xl font-semibold">{value}</p>
                    </div>
                    <span className="rounded-md bg-amber-500/15 p-2 text-amber-300">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-amber-200/50">{delta}</p>
                </CardContent>
              </Card>
            </button>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-amber-500/20 bg-stone-900/90 text-amber-50">
          <CardHeader>
            <CardTitle>Attack surface heatmap</CardTitle>
            <CardDescription className="text-amber-200/60">Severity vs frequency — click a cluster to open incident.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                onClick={() => router.push("/security/threats")}
              >
                <CartesianGrid stroke="rgba(245,158,11,0.15)" />
                <XAxis type="number" dataKey="frequency" name="Frequency" stroke="#fcd34d" />
                <YAxis type="number" dataKey="severity" name="Severity" stroke="#fcd34d" />
                <ZAxis type="number" dataKey="volume" range={[60, 400]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ background: "#1c1917", border: "1px solid #b45309" }} />
                <Scatter data={threatHeatmap} fill="#f59e0b" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-amber-500/20 bg-stone-900/90 text-amber-50">
          <CardHeader>
            <CardTitle>Login anomaly timeline</CardTitle>
            <CardDescription className="text-amber-200/60">Authentication attempts vs blocks.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={loginAnomalies}>
                <CartesianGrid stroke="rgba(245,158,11,0.12)" />
                <XAxis dataKey="h" stroke="#fcd34d" />
                <YAxis stroke="#fcd34d" />
                <Tooltip contentStyle={{ background: "#1c1917", border: "1px solid #b45309" }} />
                <Area dataKey="attempts" stroke="#fbbf24" fill="#f59e0b33" />
                <Line dataKey="blocked" stroke="#ef4444" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="border-amber-500/20 bg-stone-900/90 text-amber-50">
          <CardHeader>
            <CardTitle>Active incidents</CardTitle>
            <CardDescription className="text-amber-200/60">SOC queue with AI threat scoring.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-amber-500/20 hover:bg-transparent">
                  <TableHead className="text-amber-200/70">ID</TableHead>
                  <TableHead className="text-amber-200/70">Incident</TableHead>
                  <TableHead className="text-amber-200/70">Severity</TableHead>
                  <TableHead className="text-amber-200/70">Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {securityIncidents.map((inc) => (
                  <TableRow
                    key={inc.id}
                    className="cursor-pointer border-amber-500/10 hover:bg-amber-500/10"
                    onClick={() => router.push("/security/center")}
                  >
                    <TableCell>{inc.id}</TableCell>
                    <TableCell className="font-medium">{inc.title}</TableCell>
                    <TableCell>
                      <Badge variant={inc.severity === "Critical" ? "destructive" : "warning"}>{inc.severity}</Badge>
                    </TableCell>
                    <TableCell>{inc.owner}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="border-amber-500/20 bg-stone-900/90 text-amber-50">
          <CardHeader>
            <CardTitle>Live sessions</CardTitle>
            <CardDescription className="text-amber-200/60">Terminate or trace suspicious activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {securitySessions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  toast.message(`Session ${s.id} trace opened`);
                  router.push("/security/sessions");
                }}
                className="w-full rounded-lg border border-amber-500/15 bg-stone-950/60 p-3 text-left hover:bg-amber-500/10"
              >
                <div className="flex justify-between gap-2">
                  <p className="font-medium">{s.user}</p>
                  <Badge variant={s.risk === "High" ? "destructive" : "secondary"}>{s.risk}</Badge>
                </div>
                <p className="mt-1 text-xs text-amber-200/60">
                  {s.device} · {s.location} · {s.lastActive}
                </p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
