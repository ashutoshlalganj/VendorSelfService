"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

type Pay = { batch: string; amount: string; status: string; eta: string };

const rows: Pay[] = [
  { batch: "PB-204", amount: "$128,400", status: "Scheduled", eta: "Jun 22" },
  { batch: "PB-198", amount: "$42,900", status: "In clearing", eta: "Jun 18" },
  { batch: "PB-190", amount: "$19,200", status: "Paid", eta: "Paid Jun 02" },
];

export default function VendorPaymentsPage() {
  const [p, setP] = React.useState(40);
  const cols = React.useMemo<ColumnDef<Pay>[]>(
    () => [
      { accessorKey: "batch", header: "Batch" },
      { accessorKey: "amount", header: "Amount" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "eta", header: "ETA" },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Payment tracker</h1>
        <p className="text-sm text-muted-foreground">Clearing milestones and remittance advice (simulated).</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Next remittance</CardTitle>
          <CardDescription>ACH trace file generation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={p} />
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              setP(15);
              await mockDelay(400);
              setP(100);
              toast.message("Remittance advice VL-RA-9921 available for download");
            }}
          >
            Simulate advice ready
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">History</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={cols} data={rows} />
        </CardContent>
      </Card>
    </div>
  );
}
