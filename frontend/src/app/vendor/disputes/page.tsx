"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

type D = { id: string; topic: string; status: string; opened: string };

const rows: D[] = [
  { id: "DSP-01", topic: "Invoice INV-77855 — quantity mismatch", status: "Under review", opened: "May 28" },
  { id: "DSP-02", topic: "Late fee assessment — PO-99144", status: "Evidence requested", opened: "May 19" },
];

export default function VendorDisputesPage() {
  const [open, setOpen] = React.useState(false);
  const cols = React.useMemo<ColumnDef<D>[]>(
    () => [
      { accessorKey: "id", header: "Case" },
      { accessorKey: "topic", header: "Topic" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "opened", header: "Opened" },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Disputes</h1>
          <p className="text-sm text-muted-foreground">Structured dispute resolution with evidence lockers.</p>
        </div>
        <Button onClick={() => setOpen(true)}>Raise dispute</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Your cases</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={cols} data={rows} />
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New dispute</DialogTitle>
            <DialogDescription>Route to buyer AP and category owner (simulated).</DialogDescription>
          </DialogHeader>
          <Textarea rows={5} placeholder="Describe issue, PO/invoice references, and desired outcome…" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                await mockDelay(500);
                toast.success("Case DSP-NEW opened");
                setOpen(false);
              }}
            >
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
