"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function VendorCatalogPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Catalog uploads</h1>
        <p className="text-sm text-muted-foreground">Punchout and hosted catalogs with validation rules.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Latest payload</CardTitle>
          <CardDescription>Validated against UNSPSC mapping</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onClick={() => toast.message("Validation passed — 1,204 SKUs")}>
            Run validation
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
