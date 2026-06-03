"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

type M = { id: string; with: string; preview: string; when: string };

const rows: M[] = [
  { id: "m-1", with: "Acme — Priya Desai", preview: "Please confirm readiness for onsite audit window…", when: "Today" },
  { id: "m-2", with: "Acme — Marcus Chen", preview: "COI update accepted — no further action.", when: "Yesterday" },
];

export default function VendorCommunicationsPage() {
  const cols = React.useMemo<ColumnDef<M>[]>(
    () => [
      { accessorKey: "with", header: "With" },
      { accessorKey: "preview", header: "Preview" },
      { accessorKey: "when", header: "When" },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="text-sm text-muted-foreground">Secure threads with your customer&apos;s procurement team.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Compose</CardTitle>
          <CardDescription>Attachments are scanned and logged (simulated).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea rows={4} placeholder="Write a message…" />
          <Button
            onClick={async () => {
              await mockDelay(450);
              toast.success("Message sent");
            }}
          >
            Send
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Inbox</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={cols} data={rows} />
        </CardContent>
      </Card>
    </div>
  );
}
