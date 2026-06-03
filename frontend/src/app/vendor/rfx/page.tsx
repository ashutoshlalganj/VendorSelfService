"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";
import { Badge } from "@/components/ui/badge";

type Row = { id: string; title: string; due: string; status: "Open" | "Closed" };

const rows: Row[] = [
  { id: "RFP-118", title: "Enterprise travel management", due: "Jun 12", status: "Open" },
  { id: "RFQ-044", title: "Packaging RFQ — Q3", due: "Jun 20", status: "Open" },
  { id: "RFI-017", title: "AI governance tooling", due: "Jul 02", status: "Open" },
];

export default function VendorRfxPage() {
  const columns = React.useMemo<ColumnDef<Row>[]>(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "title", header: "Program" },
      { accessorKey: "due", header: "Due" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
      },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">RFx inbox</h1>
        <p className="text-sm text-muted-foreground">Programs where your organization is invited to participate.</p>
      </div>
      <DataTable columns={columns} data={rows} />
    </div>
  );
}
