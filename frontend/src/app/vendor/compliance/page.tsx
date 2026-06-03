"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function VendorCompliancePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Compliance dashboard</h1>
        <p className="text-sm text-muted-foreground">Certificates, policies, and attestations requested by your customer.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Program completion</CardTitle>
          <CardDescription>Weighted across mandatory workstreams</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={72} />
          <p className="text-sm text-muted-foreground">72% complete — two outstanding questionnaires.</p>
        </CardContent>
      </Card>
    </div>
  );
}
