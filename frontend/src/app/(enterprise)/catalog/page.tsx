"use client";

import * as React from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PermissionGate } from "@/components/PermissionGate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/features/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { Progress } from "@/components/ui/progress";
import { mockDelay } from "@/services/mock-delay";
import { AiSummaryCard } from "@/modules/ai/ai-summary-card";

type Row = { id: string; name: string; channel: string; sku: string; status: string };

const catalogRows: Row[] = [
  { id: "cat-1", name: "MRO fasteners — hosted", channel: "Hosted", sku: "12.4k", status: "live" },
  { id: "cat-2", name: "IT peripherals — punchout", channel: "Punchout", sku: "4.1k", status: "live" },
  { id: "cat-3", name: "Packaging — staged upload", channel: "CIF", sku: "890", status: "validation" },
];

export default function CatalogPage() {
  const [p, setP] = React.useState(0);
  const columns = React.useMemo<ColumnDef<Row>[]>(
    () => [
      { accessorKey: "name", header: "Catalog" },
      { accessorKey: "channel", header: "Channel" },
      { accessorKey: "sku", header: "SKUs" },
      { accessorKey: "status", header: "Status" },
    ],
    [],
  );

  return (
    <ProtectedRoute permission="catalog.view">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Catalog management</h1>
          <p className="text-sm text-muted-foreground">Punchout, hosted catalogs, and pricing refresh workflows.</p>
        </div>
        <AiSummaryCard title="AI normalization status">
          Latest upload shows 1.8% SKU conflicts against UNSPSC mapping — auto-resolution suggested for 92% of rows.
        </AiSummaryCard>
        <Tabs defaultValue="programs">
          <TabsList>
            <TabsTrigger value="programs">Programs</TabsTrigger>
            <TabsTrigger value="punchout">Punchout</TabsTrigger>
            <TabsTrigger value="uploads">Uploads</TabsTrigger>
            <TabsTrigger value="pricing">Pricing updates</TabsTrigger>
          </TabsList>
          <TabsContent value="programs">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Active catalogs</CardTitle>
                <CardDescription>Connected to vendor portal upload pipeline.</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={columns} data={catalogRows} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="punchout">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Punchout configuration</CardTitle>
                <CardDescription>cXML / OCI round-trip mocked for demo.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>• Buyer realm: acme-prod · Hook URL rotates every 90 days.</p>
                <PermissionGate permission="catalog.edit">
                  <Button size="sm" onClick={() => toast.message("Punchout session token refreshed (simulated)")}>
                    Rotate session token
                  </Button>
                </PermissionGate>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="uploads">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upload validation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={p} />
                <PermissionGate permission="catalog.edit">
                  <Button
                    onClick={async () => {
                      setP(15);
                      await mockDelay(300);
                      setP(100);
                      toast.success("Catalog file validated");
                    }}
                  >
                    Simulate vendor upload
                  </Button>
                </PermissionGate>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="pricing">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Pricing update batch</CardTitle>
                <CardDescription>Effective-dated price rows with approval chain.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" onClick={() => toast.message("Pricing batch PB-441 queued for approval")}>
                  Queue new batch
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}
