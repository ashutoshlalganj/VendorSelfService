"use client";

import { Badge } from "@/components/ui/badge";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Sparkles
} from "lucide-react";

export function PlatformFallback({ module }: { module: EnterpriseModule }) {
  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6">
        <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
          <Sparkles className="h-4 w-4" />
          {module.eyebrow}
        </Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
      </section>
      <Card className="border-slate-200/70 bg-slate-50 text-slate-950">
        <CardHeader>
          <CardTitle>Platform module preview</CardTitle>
          <CardDescription className="text-slate-600">This module has a custom operations center under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-300">Fallback for {module.title}. Use the module menu to continue exploring platform operations.</p>
        </CardContent>
      </Card>
    </div>
  );
}
