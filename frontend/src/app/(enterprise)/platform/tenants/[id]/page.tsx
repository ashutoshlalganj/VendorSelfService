"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, Bot, CreditCard, FileText, LockKeyhole, PlugZap, ShieldCheck } from "lucide-react";
import { getTenant } from "@/data/enterprise-modules";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const trend = [
  { m: "Jan", ai: 22, api: 58, vendors: 81 },
  { m: "Feb", ai: 28, api: 63, vendors: 84 },
  { m: "Mar", ai: 31, api: 69, vendors: 88 },
  { m: "Apr", ai: 36, api: 74, vendors: 91 },
  { m: "May", ai: 42, api: 79, vendors: 94 },
];

export default function Tenant360Page() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const tenant = getTenant(id);

  const action = (label: string) => toast.success(`${label} completed for ${tenant.name}`);

  return (
    <ProtectedRoute permission="tenants.manage">
      <div className="space-y-5 text-slate-950">
        <div className="rounded-lg border border-slate-200/70 bg-white p-5">
          <Button variant="outline" className="mb-4 border-slate-300 bg-white text-slate-950 hover:bg-slate-50" onClick={() => router.push("/platform/tenants")}>
            <ArrowLeft className="h-4 w-4" />
            Tenant grid
          </Button>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <Badge variant="outline" className="border-teal-400/30 text-teal-200">Tenant 360</Badge>
              <h1 className="mt-3 text-3xl font-semibold">{tenant.name}</h1>
              <p className="mt-1 text-sm text-slate-400">Organization profile, billing, AI spend, integrations, security posture, vendor volume, audit history, feature usage, and AI confidence.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Suspend tenant", "Enable features", "Impersonate workspace", "Open incident", "Edit billing"].map((label) => (
                <Button key={label} variant={label === "Suspend tenant" ? "destructive" : "outline"} className={label === "Suspend tenant" ? "" : "border-slate-300 bg-white text-slate-950 hover:bg-slate-50"} onClick={() => action(label)}>
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          {[
            ["Health score", "98", ShieldCheck],
            ["AI spend", tenant.metric, Bot],
            ["Vendor volume", "14,280", FileText],
            ["Security posture", "A-", LockKeyhole],
          ].map(([label, value, Icon]) => (
            <Card key={label as string} className="border-slate-200/70 bg-white text-slate-950">
              <CardContent className="p-4">
                <Icon className="h-5 w-5 text-teal-600" />
                <p className="mt-4 text-xs text-slate-500">{label as string}</p>
                <p className="mt-1 text-2xl font-semibold">{value as string}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="profile">
          <TabsList>
            <TabsTrigger value="profile">Organization profile</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="audit">Audit history</TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="mt-4 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Feature usage and confidence</CardTitle>
                <CardDescription>Clicking tenant metrics from the grid routes here.</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="m" />
                    <YAxis />
                    <Tooltip />
                    <Area dataKey="ai" stroke="#14b8a6" fill="#14b8a633" />
                    <Area dataKey="api" stroke="#3b82f6" fill="#3b82f633" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Security posture</CardTitle>
                <CardDescription>SSO, MFA, risky sessions, and conditional access.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={92} />
                <p className="text-sm text-muted-foreground">MFA coverage 96%, SAML healthy, SCIM synced 12 minutes ago.</p>
                <Button onClick={() => action("Security review")}>Open security review</Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="billing" className="mt-4 grid gap-4 md:grid-cols-3">
            {[CreditCard, Bot, FileText].map((Icon, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-base">{["Subscription", "AI spend", "Invoices"][i]}</CardTitle>
                  <CardDescription>Editable billing workflow with audit reference.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <p className="text-2xl font-semibold">{["Enterprise AI", tenant.metric, "$184K"][i]}</p>
                  <Button variant="outline" onClick={() => action(["Plan update", "AI budget update", "Invoice export"][i])}>Manage</Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          <TabsContent value="integrations" className="mt-4 grid gap-4 md:grid-cols-3">
            {["ERP sync", "Bank verification", "Webhook relay"].map((name) => (
              <Card key={name}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base"><PlugZap className="h-4 w-4" />{name}</CardTitle>
                  <CardDescription>Connection health, logs, retries, and owner.</CardDescription>
                </CardHeader>
                <CardContent><Button onClick={() => action(`${name} logs`)}>View logs</Button></CardContent>
              </Card>
            ))}
          </TabsContent>
          <TabsContent value="audit" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Audit timeline</CardTitle>
                <CardDescription>Rows expand into evidence drawers in production; simulated here with working actions.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Billing edited", "Feature flag enabled", "Security review completed", "AI budget changed"].map((event) => (
                  <button key={event} className="block w-full rounded-md border p-3 text-start hover:bg-muted/50" onClick={() => action(event)}>
                    <p className="font-medium">{event}</p>
                    <p className="text-xs text-muted-foreground">Actor trace, timestamp, and audit reference available.</p>
                  </button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}
