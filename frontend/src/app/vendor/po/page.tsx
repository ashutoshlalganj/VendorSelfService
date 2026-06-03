"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";

type Row = { id: string; buyer: string; total: string; status: string };

const rows: Row[] = [
  { id: "PO-99102", buyer: "Acme — Indirect", total: "$128,400", status: "Open" },
  { id: "PO-99144", buyer: "Acme — Packaging", total: "$42,900", status: "Partially received" },
  { id: "PO-99188", buyer: "Acme — IT", total: "$19,200", status: "Closed" },
];

export default function VendorPoPage() {
  const columns = React.useMemo<ColumnDef<Row>[]>(
    () => [
      { accessorKey: "id", header: "PO" },
      { accessorKey: "buyer", header: "Buyer org" },
      { accessorKey: "total", header: "Total" },
      { accessorKey: "status", header: "Status" },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Purchase orders</h1>
        <p className="text-sm text-muted-foreground">Fulfillment signals and ASN expectations.</p>
      </div>
      <DataTable columns={columns} data={rows} />
    </div>
  );
}
