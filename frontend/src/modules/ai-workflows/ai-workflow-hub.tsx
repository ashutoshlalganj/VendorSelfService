"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Bell } from "lucide-react";
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";
import { AiInsightList } from "@/modules/ai/ai-insight-list";
import { AiRiskStrip } from "@/modules/ai/ai-risk-strip";
import { useAuthStore } from "@/stores/auth-store";
import { useAiWorkflowStore } from "@/stores/ai-workflow-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { PermissionGate } from "@/components/PermissionGate";
import { cn } from "@/lib/utils";
import { aiWorkflowNarratives, aiWorkflowRoleMetrics } from "@/data/ai-workflows";
import type { AiWorkflowAlert, AiWorkflowTask, RoleId } from "@/types";

const statusOptions = ["all", "pending", "in_progress", "review", "resolved"] as const;

function getRoleHeadline(role: RoleId) {
  return aiWorkflowNarratives.find((item) => item.role === role)?.headline || "AI workflow intelligence";
}

function getRoleDetails(role: RoleId) {
  return aiWorkflowNarratives.find((item) => item.role === role)?.details || "AI workflow recommendations and signals.";
}

function getRoleInsights(role: RoleId) {
  return aiWorkflowNarratives.find((item) => item.role === role)?.insights || [];
}

function getRoleMetrics(role: RoleId) {
  return aiWorkflowRoleMetrics.find((item) => item.role === role)?.metrics || [];
}

function statusLabel(status: string) {
  if (status === "pending") return "Pending";
  if (status === "in_progress") return "In progress";
  if (status === "review") return "Review";
  if (status === "resolved") return "Resolved";
  return status;
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "resolved"
      ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-700/15 dark:text-emerald-300"
      : status === "review"
      ? "bg-amber-100 text-amber-800 ring-1 ring-amber-100 dark:bg-amber-700/10 dark:text-amber-200"
      : "bg-slate-100 text-slate-900 ring-1 ring-slate-100 dark:bg-slate-800 dark:text-slate-100";

  return <span className={cn("rounded-full px-2 py-1 text-[11px] font-semibold", tone)}>{statusLabel(status)}</span>;
}

function WorkflowMetricCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card className="border-border bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
      <CardContent className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
        <p className="mt-2 text-sm text-muted-foreground">{note}</p>
      </CardContent>
    </Card>
  );
}

function WorkflowAlertCard({ alert, onDismiss }: { alert: AiWorkflowAlert; onDismiss: (id: string) => Promise<void> }) {
  return (
    <Card className="border-border bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">{alert.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{alert.category} • {alert.assignedTeam}</p>
          </div>
          <Badge variant={alert.severity === "Critical" ? "destructive" : alert.severity === "High" ? "warning" : "secondary"}> {alert.severity} </Badge>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <p className="text-sm text-muted-foreground">Impact: {alert.impactedArea}</p>
          <p className="text-sm text-muted-foreground">{alert.timestamp}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onDismiss(alert.id)}>
          Acknowledge
        </Button>
      </CardContent>
    </Card>
  );
}

export function AiWorkflowHub() {
  const role = useAuthStore((state) => state.user?.role ?? "client_admin");
  const router = useRouter();
  const tasks = useAiWorkflowStore((state) => state.tasks);
  const alerts = useAiWorkflowStore((state) => state.alerts);
  const status = useAiWorkflowStore((state) => state.status);
  const loadWorkflows = useAiWorkflowStore((state) => state.loadWorkflows);
  const updateTaskStatus = useAiWorkflowStore((state) => state.updateTaskStatus);
  const dismissAlert = useAiWorkflowStore((state) => state.dismissAlert);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<typeof statusOptions[number]>("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (status === "idle") {
      loadWorkflows();
    }
  }, [status, loadWorkflows]);

  const visibleTasks = useMemo(() => {
    return tasks
      .filter((task) => task.role === role || task.role === "all")
      .filter((task) => statusFilter === "all" || task.status === statusFilter)
      .filter((task) => `${task.title} ${task.domain} ${task.owner}`.toLowerCase().includes(search.toLowerCase()));
  }, [tasks, role, statusFilter, search]);

  const visibleAlerts = useMemo(() => {
    return alerts.filter((alert) => alert.role === role || alert.role === "all").filter((alert) => alert.title.toLowerCase().includes(search.toLowerCase()));
  }, [alerts, role, search]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(visibleTasks.length / pageSize));
  const pagedTasks = visibleTasks.slice((page - 1) * pageSize, page * pageSize);

  const headline = getRoleHeadline(role);
  const details = getRoleDetails(role);
  const insights = getRoleInsights(role);
  const metrics = getRoleMetrics(role);

  const handleUpdateStatus = async (taskId: string, nextStatus: AiWorkflowTask["status"]) => {
    await updateTaskStatus(taskId, nextStatus);
    toast.success("Task status updated");
  };

  const handleDismissAlert = async (alertId: string) => {
    await dismissAlert(alertId);
    toast.success("Alert acknowledged");
  };

  return (
    <div className="space-y-6 bg-white text-slate-950">
      <section className="rounded-xl border border-border bg-white text-slate-950 p-6 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <Badge className="border-border bg-slate-100 text-slate-900">AI Workflow Intelligence</Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{headline}</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{details}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => router.push("/ai/usage")}>AI usage</Button>
            <Button variant="outline" onClick={() => toast.success("AI workflow snapshot generated")}>Export snapshot</Button>
          </div>
        </div>
      </section>

      {status === "error" ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive-foreground">
          There was an issue retrieving AI workflow data. Retry the page or contact your platform administrator.
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <WorkflowMetricCard key={metric.label} label={metric.label} value={metric.value} note={metric.note} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <Card className="border-border bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
          <CardHeader>
            <CardTitle>AI workflow summary</CardTitle>
            <CardDescription>Actionable recommendations and anomaly guidance for your role.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <AiSummaryCard title="AI workflow recommendations">
              <AiInsightList items={insights} />
            </AiSummaryCard>
            <div className="grid gap-3 sm:grid-cols-2">
              <AiRiskStrip level={role === "security_admin" ? "high" : role === "finance_admin" ? "medium" : "low"} label="Priority signal" detail="Review the highest-priority workflow and validate next-step automation." />
              <AiRiskStrip level={role === "procurement_admin" ? "medium" : "low"} label="Actionable insight" detail="Deploy the next AI recommendation into an operational workflow." />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => router.push(role === "finance_admin" ? "/spend" : "/rfx")}>Go to workflow source</Button>
              <Button variant="outline" onClick={() => toast.success("AI assistance queued")}>Request AI assistant</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
          <CardHeader>
            <CardTitle>Live alerts</CardTitle>
            <CardDescription>Alerts scoped to your role with AI confidence and ownership.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {status === "loading" ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                ))}
              </div>
            ) : visibleAlerts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">No active alerts for your role.</div>
            ) : (
              visibleAlerts.map((alert) => <WorkflowAlertCard key={alert.id} alert={alert} onDismiss={handleDismissAlert} />)
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">AI workflow task queue</p>
            <p className="text-sm text-muted-foreground">Review tasks, change status, and drill into source workflows.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Input placeholder="Search tasks, owners, domains" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="max-w-sm" />
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as typeof statusOptions[number]);
                setPage(1);
              }}
              className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>{option === "all" ? "All statuses" : statusLabel(option)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950">
          <table className="table-auto w-full min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Task</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Domain</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Owner</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Due</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:bg-slate-950 dark:divide-slate-700">
              {status === "loading" ? (
                [...Array(pageSize)].map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    {[...Array(6)].map((cell, cellIndex) => (
                      <td key={cellIndex} className="h-12 px-4 py-3 text-muted-foreground">&nbsp;</td>
                    ))}
                  </tr>
                ))
              ) : pagedTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No tasks match your filters.
                  </td>
                </tr>
              ) : (
                pagedTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-900">
                    <td className="px-4 py-3 text-foreground">
                      <button
                        type="button"
                        onClick={() => router.push(task.route)}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {task.title}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{task.domain}</td>
                    <td className="px-4 py-3 text-muted-foreground">{task.owner}</td>
                    <td className="px-4 py-3 text-muted-foreground">{task.due}</td>
                    <td className="px-4 py-3"><StatusBadge status={task.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <PermissionGate permission="ai.workflows.manage" fallback={null}>
                          <Button size="sm" variant="secondary" onClick={() => handleUpdateStatus(task.id, task.status === "resolved" ? "review" : "resolved")}> 
                            {task.status === "resolved" ? "Reopen" : "Resolve"}
                          </Button>
                        </PermissionGate>
                        <Button size="sm" variant="outline" onClick={() => router.push(task.route)}>
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 rounded-b-xl border-t border-border bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <div className="text-muted-foreground">{visibleTasks.length} tasks matched</div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
              Previous
            </Button>
            <span>Page {page} of {totalPages}</span>
            <Button variant="outline" size="sm" onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
              Next
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-border bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
        <CardHeader>
          <CardTitle>Role-specific AI briefing</CardTitle>
          <CardDescription>Use these recommendations to coordinate across procurement, finance, security, and operations.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {insights.map((item) => (
              <li key={item} className="flex gap-2 rounded-lg border border-border bg-slate-50 p-3">
                <Bell className="mt-0.5 h-4 w-4 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
