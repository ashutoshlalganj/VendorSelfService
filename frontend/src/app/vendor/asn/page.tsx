"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

export default function VendorAsnPage() {
  const [p, setP] = useState(0);
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">ASN submission</h1>
        <p className="text-sm text-muted-foreground">Advance ship notices with simulated carrier integrations.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Upload shipment file</CardTitle>
          <CardDescription>CSV or EDI — mocked upload progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={p} />
          <Button
            onClick={async () => {
              setP(10);
              await mockDelay(200);
              setP(55);
              await mockDelay(250);
              setP(100);
              toast.success("ASN accepted (simulated)");
            }}
          >
            Simulate upload
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
