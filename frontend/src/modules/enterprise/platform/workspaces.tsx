"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle } from "@/components/ui/sheet";
import type { EnterpriseModule } from "@/data/enterprise-modules";
import {
Layers
} from "lucide-react";
import { useMemo,useState } from "react";
import { toast } from "sonner";
import {
workspaceCards
} from "./platform-data";

export function PlatformWorkspaces({ module }: { module: EnterpriseModule }) {
  const [selectedWorkspace, setSelectedWorkspace] = useState<string | null>(null);
  const [filter, setFilter] = useState("Active");

  const filteredWorkspaces = useMemo(
    () => workspaceCards.filter((workspace) => filter === "All" || (filter === "Active" ? workspace.api > 70 : workspace.api <= 70)),
    [filter],
  );

  return (
    <div className="space-y-5 text-slate-950">
      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-2xl shadow-slate-200/40">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-200 text-slate-700 gap-2">
              <Layers className="h-4 w-4" />
              {module.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">{module.title}</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">{module.description}</p>
          </div>
          <Button onClick={() => toast.success("Workspace topology refreshed")}>Refresh topology</Button>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        {filteredWorkspaces.map((workspace) => (
          <button key={workspace.name} type="button" onClick={() => setSelectedWorkspace(workspace.name)} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 text-left transition hover:border-slate-300">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{workspace.name}</h2>
                <p className="text-xs text-slate-600">Owner: {workspace.owner}</p>
              </div>
              <Badge variant="secondary">{workspace.region}</Badge>
            </div>
            <div className="mt-4 grid gap-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>API utilization</span>
                <span>{workspace.api}%</span>
              </div>
              <Progress value={workspace.api} />
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>AI requests</span>
                <span>{workspace.ai}%</span>
              </div>
              <Progress value={workspace.ai} />
              <p className="text-xs text-slate-600">Storage: {workspace.storage}</p>
            </div>
          </button>
        ))}
      </div>

      <Card className="border-slate-200/70 bg-white text-slate-950">
        <CardHeader>
          <CardTitle className="text-base">Workspace lifecycle analytics</CardTitle>
          <CardDescription className="text-slate-600">Active collaboration streams and regional assignment metrics.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/70 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Collaboration stream</p>
              <p className="mt-4 text-3xl font-semibold">4 active workspaces</p>
              <p className="mt-2 text-sm text-slate-600">Shared API and AI pipelines across teams with governance checkpoints.</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Topology health</p>
              <p className="mt-4 text-3xl font-semibold">93%</p>
              <p className="mt-2 text-sm text-slate-600">No workspace dependencies currently degraded; one configuration drift flagged.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        {['All','Active','Under threshold'].map((option) => (
          <Button key={option} variant={filter === option ? "default" : "outline"} size="sm" onClick={() => setFilter(option)}>{option}</Button>
        ))}
      </div>

      <Sheet open={!!selectedWorkspace} onOpenChange={(open) => !open && setSelectedWorkspace(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedWorkspace}</SheetTitle>
            <SheetDescription>Workspace topology, owner, collaboration score, and API health.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <p className="text-sm text-slate-300">Detailed workspace telemetry with current API request rate, AI activity, and regional routing.</p>
            <Button onClick={() => toast.success("Workspace analytics exported")}>Export workspace report</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
