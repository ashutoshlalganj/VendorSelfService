"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

export default function VendorProfilePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile & banking</h1>
        <p className="text-sm text-muted-foreground">Keep your legal entity data synchronized with customer records.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Primary remit-to</CardTitle>
          <CardDescription>Bank tokens are masked in vendor view.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={async () => {
              await mockDelay(600);
              toast.success("Bank verification refreshed (simulated)");
            }}
          >
            Refresh bank verification
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
