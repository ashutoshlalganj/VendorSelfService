"use client";

import * as React from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PermissionGate } from "@/components/PermissionGate";
import { useAppDataStore } from "@/stores/app-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { mockDelay } from "@/services/mock-delay";
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";
import { AiInsightList } from "@/modules/ai/ai-insight-list";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function VerificationDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const rows = useAppDataStore((s) => s.verification);
  const update = useAppDataStore((s) => s.updateVerificationStatus);
  const c = rows.find((r) => r.id === params.id);
  const [sanctionsOpen, setSanctionsOpen] = React.useState(false);
  const [rejectOpen, setRejectOpen] = React.useState(false);

  if (!c) notFound();

  return (
    <ProtectedRoute permission="verification.view">
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/verification" className="hover:text-foreground">
            Verification queue
          </Link>{" "}
          / <span className="text-foreground">{c.vendorName}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Case {c.id}</h1>
            <p className="text-sm text-muted-foreground">
              {c.vendorName} · Stage <span className="uppercase">{c.stage}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="capitalize">
              {c.status.replace("_", " ")}
            </Badge>
            <Badge variant={c.priority === "high" ? "destructive" : "secondary"}>{c.priority} priority</Badge>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <AiSummaryCard title="AI triage memo">
            Evidence bundle aligns with {c.stage === "sanctions" ? "OFAC-style" : "policy"} screening tier. Recommend
            secondary analyst only if fuzzy match score exceeds 0.82 on subsidiary graph.
          </AiSummaryCard>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">SLA</CardTitle>
              <CardDescription>Time remaining before auto-escalation</CardDescription>
            </CardHeader>
            <CardContent className="text-2xl font-semibold">{c.slaHoursLeft}h</CardContent>
          </Card>
        </div>

        <Tabs defaultValue="ocr">
          <TabsList>
            <TabsTrigger value="ocr">AI OCR</TabsTrigger>
            <TabsTrigger value="fraud">Fraud flags</TabsTrigger>
            <TabsTrigger value="workflow">Workflow</TabsTrigger>
          </TabsList>
          <TabsContent value="ocr">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Extraction preview</CardTitle>
                <CardDescription>Structured fields inferred from uploaded artifacts</CardDescription>
              </CardHeader>
              <CardContent className="rounded-md border bg-muted/30 p-4 font-mono text-sm leading-relaxed text-muted-foreground">
                {c.ocrSnippet ?? "No OCR payload for this stage."}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="fraud">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Fraud & anomaly signals</CardTitle>
                <CardDescription>Rules engine + graph features</CardDescription>
              </CardHeader>
              <CardContent>
                {c.fraudFlags?.length ? (
                  <AiInsightList items={c.fraudFlags} />
                ) : (
                  <p className="text-sm text-muted-foreground">No open fraud flags.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="workflow">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Actions</CardTitle>
                <CardDescription>All transitions are simulated locally</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {c.stage === "sanctions" ? (
                  <Button variant="outline" onClick={() => setSanctionsOpen(true)}>
                    Sanctions hit playbook
                  </Button>
                ) : null}
                <PermissionGate permission="verification.review">
                  <Button
                    onClick={async () => {
                      await mockDelay(500);
                      update(c.id, "approved");
                      toast.success("Case approved");
                      router.push("/verification");
                    }}
                  >
                    Approve
                  </Button>
                  <Button variant="destructive" onClick={() => setRejectOpen(true)}>
                    Reject
                  </Button>
                </PermissionGate>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={sanctionsOpen} onOpenChange={setSanctionsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sanctions hit — analyst checklist</DialogTitle>
            <DialogDescription>
              Compare extracted UBO graph with watchlist entries. Require dual approval before hard decline.
            </DialogDescription>
          </DialogHeader>
          <AiInsightList
            items={[
              "Pull refreshed corporate tree from registry connector.",
              "Attach translated board resolution if jurisdiction ≠ EN.",
              "Log rationale in immutable audit note before final disposition.",
            ]}
          />
          <DialogFooter>
            <Button onClick={() => setSanctionsOpen(false)}>Acknowledge</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject case</DialogTitle>
            <DialogDescription>Vendor receives structured remediation tasks (simulated).</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="rej">Reason</Label>
            <Textarea id="rej" placeholder="Document mismatch / policy breach / other…" rows={4} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                await mockDelay(450);
                update(c.id, "rejected");
                toast.message("Rejection logged");
                setRejectOpen(false);
                router.push("/verification");
              }}
            >
              Confirm rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProtectedRoute>
  );
}
