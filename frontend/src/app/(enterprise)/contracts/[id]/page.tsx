"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { seedContracts } from "@/data/contracts";
import { seedActivities } from "@/data/activities";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ContractDetailPage() {
  const params = useParams<{ id: string }>();
  const contract = seedContracts.find((c) => c.id === params.id);
  if (!contract) notFound();
  const contractActivities = seedActivities.filter((a) => a.vendorId === contract.vendorId);

  return (
    <ProtectedRoute permission="contracts.view">
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/contracts" className="hover:text-foreground">
            Contracts
          </Link>{" "}
          / <span className="text-foreground">{contract.title}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{contract.title}</h1>
            <p className="text-sm text-muted-foreground">{contract.vendorName}</p>
          </div>
          <Badge variant="outline">{contract.status}</Badge>
        </div>

        <Tabs defaultValue="summary">
          <TabsList>
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="redline">Redlining</TabsTrigger>
            <TabsTrigger value="ai">AI clause review</TabsTrigger>
            <TabsTrigger value="workflow">Approvals</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="summary">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Commercial terms</CardTitle>
                <CardDescription>Normalized metadata for reporting and renewals.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm md:grid-cols-2">
                <Row label="Value" value={formatCurrency(contract.value, contract.currency)} />
                <Row label="Owner" value={contract.owner} />
                <Row label="Start" value={formatDate(contract.startDate)} />
                <Row label="End" value={formatDate(contract.endDate)} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="redline">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Tracked changes</CardTitle>
                <CardDescription>Side-by-side diff view is mocked for this frontend build.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Liability cap article shows +2 unresolved comments from legal.</p>
                <p>• Data processing exhibit accepted with AI-suggested jurisdiction footnote.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="ai">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI clause review</CardTitle>
                <CardDescription>Policy alignment against your standard playbook.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>Indemnity carve-outs align with preferred posture in 11 of 12 clauses.</p>
                <Separator />
                <Button size="sm" variant="outline">
                  Regenerate memo
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="workflow">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Signature & approvals</CardTitle>
                <CardDescription>Sequential approvers with enterprise identity assurance.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Procurement — approved</p>
                <p>• Legal — in review</p>
                <p>• Finance — queued</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contract activity</CardTitle>
                <CardDescription>Events linked to vendor {contract.vendorName}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                {contractActivities.length ? (
                  contractActivities.map((a) => (
                    <div key={a.id} className="rounded-md border px-3 py-2">
                      <p className="font-medium text-foreground">{a.title}</p>
                      <p className="text-xs">{formatDate(a.at)} · {a.actor}</p>
                      <p className="mt-1">{a.description}</p>
                    </div>
                  ))
                ) : (
                  <p>No linked vendor timeline entries for this contract.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border bg-muted/20 px-3 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
