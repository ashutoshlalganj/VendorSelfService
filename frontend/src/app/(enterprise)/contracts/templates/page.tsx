"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const templates = ["MSA — Global services", "Order form — Cloud", "SOW — Professional services", "NDA — Mutual"];

export default function ContractTemplatesPage() {
  return (
    <ProtectedRoute permission="contracts.view">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Contract templates</h1>
          <p className="text-sm text-muted-foreground">Version-controlled starting points with clause linkage.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {templates.map((t) => (
            <Card key={t}>
              <CardHeader>
                <CardTitle className="text-base">{t}</CardTitle>
                <CardDescription>Last published 14 days ago</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="sm" variant="outline" onClick={() => toast.message("Preview opened (simulated)")}>
                  Preview
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
