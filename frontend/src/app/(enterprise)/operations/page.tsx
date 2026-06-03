"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/features/data-table";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { mockDelay } from "@/services/mock-delay";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Q = { id: string; vendor: string; topic: string; age: string; status: string };
const queries: Q[] = [
  { id: "Q-8821", vendor: "Northwind Logistics", topic: "Payment term clarification", age: "2d", status: "Open" },
  { id: "Q-8824", vendor: "Helios Materials", topic: "COI renewal evidence", age: "5h", status: "In progress" },
  { id: "Q-8829", vendor: "Apex Cloud Services", topic: "Data residency addendum", age: "1d", status: "Awaiting legal" },
];

type Msg = { id: string; thread: string; last: string; channel: string };
const comms: Msg[] = [
  { id: "th-01", thread: "Helios — sanctions clarification", last: "Today 09:14", channel: "Secure mail" },
  { id: "th-02", thread: "Northwind — QBR deck", last: "Yesterday", channel: "Portal" },
];

export default function OperationsPage() {
  const [broadcastOpen, setBroadcastOpen] = React.useState(false);
  const qCols = React.useMemo<ColumnDef<Q>[]>(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "vendor", header: "Vendor" },
      { accessorKey: "topic", header: "Topic" },
      { accessorKey: "age", header: "Age" },
      { accessorKey: "status", header: "Status" },
    ],
    [],
  );
  const mCols = React.useMemo<ColumnDef<Msg>[]>(
    () => [
      { accessorKey: "thread", header: "Thread" },
      { accessorKey: "last", header: "Last activity" },
      { accessorKey: "channel", header: "Channel" },
    ],
    [],
  );

  return (
    <ProtectedRoute permission="operations.view">
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Vendor operations</h1>
            <p className="text-sm text-muted-foreground">Queries, broadcasts, surveys, and communication history.</p>
          </div>
          <Button onClick={() => setBroadcastOpen(true)}>New announcement</Button>
        </div>
        <Tabs defaultValue="queries">
          <TabsList>
            <TabsTrigger value="queries">Queries</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="surveys">Surveys</TabsTrigger>
            <TabsTrigger value="comms">Communications</TabsTrigger>
          </TabsList>
          <TabsContent value="queries">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Vendor query queue</CardTitle>
                <CardDescription>SLA-backed responses with audit trail.</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={qCols} data={queries} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="announcements">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Broadcasts</CardTitle>
                <CardDescription>Targeted by segment, category, and region.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>• Q3 sourcing calendar — published to all strategic vendors.</p>
                <p>• Carbon reporting template v2 — published to manufacturing cohort.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="surveys">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Active surveys</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Supplier experience pulse — 64% response rate.</p>
                <p>Logistics disruption readiness — closes in 6 days.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="comms">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Communication history</CardTitle>
                <CardDescription>Immutable threads across channels.</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={mCols} data={comms} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={broadcastOpen} onOpenChange={setBroadcastOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Broadcast announcement</DialogTitle>
            <DialogDescription>Delivered to portal inboxes and optional email relay (simulated).</DialogDescription>
          </DialogHeader>
          <Textarea rows={5} placeholder="Write the announcement…" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setBroadcastOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                await mockDelay(500);
                toast.success("Broadcast scheduled");
                setBroadcastOpen(false);
              }}
            >
              Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProtectedRoute>
  );
}
