"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "@/components/ui/table";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import { cn } from "@/lib/utils";
import {
Bolt
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
planTiers
} from "./platform-data";

export function PlatformPlans({ module }: { module: EnterpriseModule }) {
  const [addons, setAddons] = useState({ "AI Pack": true, "Dedicated SRE": false, "Priority Support": true });

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Bolt className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button onClick={() => toast.success("Upgrade workflow opened")}>Upgrade plan</Button>
            <Button variant="outline" onClick={() => toast.success("Pricing simulation updated")}>Run simulation</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {planTiers.map((tier) => (
          <Card key={tier.name} className={cn("rounded-3xl border p-5", tier.highlight ? "border-cyan-400/30 bg-slate-50" : "border-slate-200/70 bg-slate-50")}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{tier.name}</CardTitle>
                {tier.highlight ? <Badge>Popular</Badge> : null}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-semibold">{tier.price}</p>
              <div className="space-y-2 text-sm text-slate-600">
                {tier.details.map((item) => <p key={item}>• {item}</p>)}
              </div>
              <Button className="w-full" onClick={() => toast.success(`${tier.name} selected for upgrade`)}>Select</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Pricing intelligence matrix</CardTitle>
          <CardDescription className="text-slate-600">Feature comparison, AI add-ons, and renewal forecast for enterprise contracts.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                {planTiers.map((tier) => (<TableHead key={tier.name}>{tier.name}</TableHead>))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["AI tokens", "Included", "Included", "Unlimited"],
                ["Tenant count", "30", "50", "Unlimited"],
                ["Dedicated support", "No", "Yes", "Yes"],
                ["SLA", "99.9%", "99.95%", "99.99%"],
              ].map((row) => (
                <TableRow key={row[0]}>
                  <TableCell>{row[0]}</TableCell>
                  <TableCell>{row[1]}</TableCell>
                  <TableCell>{row[2]}</TableCell>
                  <TableCell>{row[3]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-600">AI add-ons</p>
            <p className="mt-1 text-lg font-semibold">Current quote impact</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.entries(addons).map(([name, enabled]) => (
              <div key={name} className="flex items-center gap-2 rounded-full border border-slate-200/70 px-4 py-2">
                <Switch checked={enabled} onCheckedChange={(value) => setAddons((prev) => ({ ...prev, [name]: value }))} />
                <span className="text-sm text-slate-300">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
