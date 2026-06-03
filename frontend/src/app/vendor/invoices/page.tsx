"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/features/data-table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

type Invoice = { id: string; po: string; amount: string; status: "Submitted" | "Approved" | "Paid" };

const rows: Invoice[] = [
  { id: "INV-77821", po: "PO-99102", amount: "$128,400", status: "Paid" },
  { id: "INV-77855", po: "PO-99144", amount: "$42,900", status: "Approved" },
  { id: "INV-77890", po: "PO-99188", amount: "$19,200", status: "Submitted" },
  { id: "INV-77901", po: "PO-99201", amount: "$240,000", status: "Submitted" },
  { id: "INV-77912", po: "PO-99212", amount: "$8,750", status: "Paid" },
];

export default function VendorInvoicesPage() {
  const columns = React.useMemo<ColumnDef<Invoice>[]>(
    () => [
      { accessorKey: "id", header: "Invoice" },
      { accessorKey: "po", header: "PO" },
      { accessorKey: "amount", header: "Amount" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <Badge variant="secondary">{row.original.status}</Badge>,
      },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
        <p className="text-sm text-muted-foreground">Submit new invoices and track validation & payment status.</p>
      </div>
      <Tabs defaultValue="history">
        <TabsList>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="submit">Submit invoice</TabsTrigger>
        </TabsList>
        <TabsContent value="history">
          <DataTable columns={columns} data={rows} />
        </TabsContent>
        <TabsContent value="submit">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">New submission</CardTitle>
              <CardDescription>PDF + line items — virus scan and PO match are simulated.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="po">PO reference</Label>
                <Input id="po" placeholder="PO-99102" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amt">Amount (USD)</Label>
                <Input id="amt" placeholder="128400" />
              </div>
              <Button
                onClick={async () => {
                  await mockDelay(700);
                  toast.success("Invoice submitted — INV-SIM-NEW");
                }}
              >
                Submit for validation
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
