"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function VendorSupportPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Help center</h1>
        <p className="text-sm text-muted-foreground">Guided answers and human escalation paths.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Create support case</CardTitle>
          <CardDescription>Typical first response under 4 business hours (simulated)</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => toast.success("Case VL-90821 opened")}>Open ticket</Button>
        </CardContent>
      </Card>
    </div>
  );
}
