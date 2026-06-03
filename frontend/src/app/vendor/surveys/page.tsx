"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export default function VendorSurveysPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Surveys</h1>
        <p className="text-sm text-muted-foreground">Pulse checks requested by your customer.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Supplier experience pulse</CardTitle>
          <CardDescription>Due in 5 days · estimated 6 minutes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={35} />
          <Button onClick={() => toast.message("Survey progress saved (simulated)")}>Continue survey</Button>
        </CardContent>
      </Card>
    </div>
  );
}
