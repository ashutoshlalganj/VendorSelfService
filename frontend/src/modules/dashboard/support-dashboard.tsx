"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Headphones, LifeBuoy, MessageSquare, Sparkles, Timer, Users, Workflow } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supportCases, supportSlaSeries } from "@/data/enterprise-seed";
import { toast } from "sonner";

const queueVolume = [
  { d: "Mon", opened: 42, resolved: 38 },
  { d: "Tue", opened: 51, resolved: 44 },
  { d: "Wed", opened: 47, resolved: 49 },
  { d: "Thu", opened: 58, resolved: 52 },
  { d: "Fri", opened: 44, resolved: 48 },
];

export function SupportDashboard() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50/50 p-6 shadow-sm dark:border-violet-500/20 dark:from-indigo-950/50 dark:via-slate-950 dark:to-slate-950">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-violet-300 bg-violet-100 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
              <Headphones className="h-3.5 w-3.5" />
              Customer operations
            </Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Support & case resolution hub</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Vendor escalations, verification assists, SLA tracking, and cross-team workflows — optimized for agents, not procurement buyers.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="bg-violet-600 hover:bg-violet-700" onClick={() => router.push("/verification")}>
              Open verification queue
            </Button>
            <Button variant="outline" onClick={() => router.push("/vendors")}>
              Vendor directory
            </Button>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-6">
        {([
          ["Open cases", "74", "18 P1", LifeBuoy],
          ["SLA compliance", "96.4%", "+1.2%", Timer],
          ["Avg handle time", "4h 12m", "-22m", Workflow],
          ["Escalations", "11", "3 legal", Users],
          ["Vendor messages", "128", "22 unread", MessageSquare],
          ["CSAT (7d)", "4.7", "+0.2", Sparkles],
        ] as const).map(([title, value, delta, Icon], i) => (
          <motion.div key={title as string} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <Card className="h-full border-violet-100 transition hover:-translate-y-0.5 hover:shadow-md dark:border-violet-500/15">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{title}</p>
                    <p className="mt-2 text-2xl font-semibold">{value}</p>
                  </div>
                  <span className="rounded-md bg-violet-500/10 p-2 text-violet-600 dark:text-violet-300">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{delta}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Case volume</CardTitle>
            <CardDescription>Opened vs resolved this week.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={queueVolume}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="d" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="opened" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" fill="#a78bfa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>SLA attainment trend</CardTitle>
            <CardDescription>First-response and resolution targets.</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={supportSlaSeries}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/70" />
                <XAxis dataKey="week" />
                <YAxis domain={[85, 100]} />
                <Tooltip />
                <Line dataKey="frt" stroke="#7c3aed" strokeWidth={2} />
                <Line dataKey="resolution" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Priority case queue</CardTitle>
          <CardDescription>Click a case to open vendor context and workflow actions.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {supportCases.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                toast.success(`Case ${c.id} assigned to you`);
                router.push(c.href);
              }}
              className="rounded-xl border border-violet-100 p-4 text-left transition hover:border-violet-300 hover:bg-violet-50/50 dark:border-violet-500/20 dark:hover:bg-violet-950/30"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant={c.priority === "P1" ? "destructive" : c.priority === "P2" ? "warning" : "secondary"}>
                  {c.priority}
                </Badge>
                <span className="text-xs text-muted-foreground">{c.sla}</span>
              </div>
              <p className="mt-3 font-semibold">{c.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.vendor}</p>
              <Progress value={c.progress} className="mt-3" />
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
