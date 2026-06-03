"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { seedRfx } from "@/data/rfx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import * as React from "react";

export default function RfxDetailPage() {
  const params = useParams<{ id: string }>();
  const rfx = seedRfx.find((r) => r.id === params.id);
  const [awardOpen, setAwardOpen] = React.useState(false);
  if (!rfx) notFound();

  return (
    <ProtectedRoute permission="rfx.manage">
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/rfx" className="hover:text-foreground">
            RFx
          </Link>{" "}
          / <span className="text-foreground">{rfx.title}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{rfx.title}</h1>
            <p className="text-sm text-muted-foreground">
              {rfx.type} · Owner {rfx.owner}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{rfx.status}</Badge>
            <Button variant="outline" onClick={() => setAwardOpen(true)}>
              Award scenario
            </Button>
          </div>
        </div>

        <Tabs defaultValue="compare">
          <TabsList>
            <TabsTrigger value="compare">Bid comparison</TabsTrigger>
            <TabsTrigger value="qa">Vendor Q&A</TabsTrigger>
            <TabsTrigger value="auction">Reverse auction</TabsTrigger>
          </TabsList>
          <TabsContent value="compare">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Normalized bid grid</CardTitle>
                <CardDescription>AI scoring across price, SLA, and innovation dimensions.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Vendor A — total score 88.4 (price leadership)</p>
                <p>• Vendor B — total score 86.1 (service excellence)</p>
                <p>• Vendor C — total score 82.7 (balanced)</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="qa">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Structured Q&A</CardTitle>
                <CardDescription>Publish clarifications to all participants simultaneously.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                No outstanding questions — last clarification posted 2 days ago.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="auction">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Reverse auction console</CardTitle>
                <CardDescription>Live bidding is mocked — latency-optimized UX in production.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-3">
                <Metric label="Best bid" value="$412K" />
                <Metric label="Participants" value={`${rfx.responses}`} />
                <Metric label="Time remaining" value="02:18:44" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={awardOpen} onOpenChange={setAwardOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Award recommendation</DialogTitle>
            <DialogDescription>Co-pilot suggests Vendor A with controllable residual risk on delivery SLAs.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAwardOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                await mockDelay(500);
                toast.success("Award recorded (simulated)");
                setAwardOpen(false);
              }}
            >
              Confirm award
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProtectedRoute>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-muted/20 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}
