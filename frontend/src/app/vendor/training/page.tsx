"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VendorTrainingPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Training center</h1>
        <p className="text-sm text-muted-foreground">Enablement for portal workflows and policy changes.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Modern slavery refresher</CardTitle>
          <CardDescription>Required annually for strategic tier</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Launch module</Button>
        </CardContent>
      </Card>
    </div>
  );
}
