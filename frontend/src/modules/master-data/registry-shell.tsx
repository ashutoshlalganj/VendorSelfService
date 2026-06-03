"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PermissionGate } from "@/components/PermissionGate";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/features/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { mockDelay } from "@/services/mock-delay";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type RegistryRow = { id: string; name: string; version: string; owner: string; status: string };

export function RegistryWorkspace({
  title,
  description,
  rows,
  permission = "master_data.view",
}: {
  title: string;
  description: string;
  rows: RegistryRow[];
  permission?: "master_data.view" | "master_data.edit";
}) {
  const [data, setData] = React.useState(rows);
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");

  const columns = React.useMemo<ColumnDef<RegistryRow>[]>(
    () => [
      { accessorKey: "name", header: "Name" },
      { accessorKey: "version", header: "Version" },
      { accessorKey: "owner", header: "Owner" },
      { accessorKey: "status", header: "Status" },
    ],
    [],
  );

  return (
    <ProtectedRoute permission={permission}>
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/master-data" className="hover:text-foreground">
            Master data
          </Link>{" "}
          / <span className="text-foreground">{title}</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
          <PermissionGate permission="master_data.edit">
            <Button onClick={() => setOpen(true)}>Create / import</Button>
          </PermissionGate>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Registry</CardTitle>
            <CardDescription>Version history and import/export are simulated.</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={data} />
          </CardContent>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New record</DialogTitle>
            <DialogDescription>Commits to local registry only.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="nm">Name</Label>
            <Input id="nm" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                await mockDelay(400);
                if (!name.trim()) return;
                setData((d) => [
                  ...d,
                  {
                    id: `new-${Date.now()}`,
                    name: name.trim(),
                    version: "v0.1-draft",
                    owner: "You",
                    status: "draft",
                  },
                ]);
                toast.success("Saved to registry");
                setName("");
                setOpen(false);
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProtectedRoute>
  );
}
