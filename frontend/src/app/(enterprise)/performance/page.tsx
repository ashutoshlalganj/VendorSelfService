"use client";

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/features/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";

const kpiTrend = [
  { q: "Q1", otd: 92, quality: 4.3 },
  { q: "Q2", otd: 89, quality: 4.2 },
  { q: "Q3", otd: 94, quality: 4.5 },
  { q: "Q4", otd: 91, quality: 4.4 },
];

type Score = { vendor: string; tier: string; otd: string; quality: string; issue: string };

const scores: Score[] = [
  { vendor: "Northwind Logistics", tier: "Strategic", otd: "94%", quality: "4.6", issue: "None" },
  { vendor: "Helios Materials", tier: "Watchlist", otd: "81%", quality: "3.9", issue: "Quality variance — metals batch" },
  { vendor: "Apex Cloud Services", tier: "Strategic", otd: "97%", quality: "4.7", issue: "None" },
  { vendor: "BlueRiver Packaging", tier: "Standard", otd: "88%", quality: "4.1", issue: "ASN timeliness" },
  { vendor: "Zenith Components", tier: "Strategic", otd: "93%", quality: "4.5", issue: "None" },
];

export default function PerformancePage() {
  const columns = React.useMemo<ColumnDef<Score>[]>(
    () => [
      { accessorKey: "vendor", header: "Vendor" },
      { accessorKey: "tier", header: "Tier" },
      { accessorKey: "otd", header: "OTD" },
      { accessorKey: "quality", header: "Quality" },
      {
        accessorKey: "issue",
        header: "Open issue",
        cell: ({ row }) =>
          row.original.issue === "None" ? (
            <Badge variant="success">Clear</Badge>
          ) : (
            <Badge variant="warning">Review</Badge>
          ),
      },
    ],
    [],
  );

  return (
    <ProtectedRoute permission="performance.view">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Vendor performance</h1>
          <p className="text-sm text-muted-foreground">Scorecards, SLA/KPI definitions, and delivery & quality signals.</p>
        </div>
        <AiSummaryCard title="AI performance digest">
          Portfolio on-time delivery improved 3.1 pts quarter-on-quarter, driven by logistics remediation on Polar
          routes. Quality scores stable; single outlier tied to Helios batch variance.
        </AiSummaryCard>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">OTD % trend</CardTitle>
              <CardDescription>Enterprise aggregate — trailing quarters</CardDescription>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpiTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                  <XAxis dataKey="q" />
                  <YAxis domain={[80, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="otd" stroke="hsl(var(--primary))" strokeWidth={2} dot />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quality index</CardTitle>
              <CardDescription>Normalized 1–5 from QBR surveys & NCR volume</CardDescription>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={kpiTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                  <XAxis dataKey="q" />
                  <YAxis domain={[3.5, 5]} />
                  <Tooltip />
                  <Bar dataKey="quality" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vendor scorecards</CardTitle>
            <CardDescription>Drill into vendor 360 for full KPI lineage.</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={scores} />
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
