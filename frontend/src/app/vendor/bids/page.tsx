"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

export default function VendorBidsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bid submission</h1>
        <p className="text-sm text-muted-foreground">Structured response for RFP-118 — evaluation mode is blind until lock.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Technical response</CardTitle>
          <CardDescription>Attach narrative; pricing grid is on a separate secured step (simulated).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea rows={8} placeholder="Describe solution architecture, transition plan, and differentiators…" />
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={async () => {
                await mockDelay(600);
                toast.success("Bid draft saved");
              }}
            >
              Save draft
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/vendor/rfx">Back to RFx inbox</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
