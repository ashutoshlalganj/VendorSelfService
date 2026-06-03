"use client";

import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";

export default function RfxNewPage() {
  const router = useRouter();
  return (
    <ProtectedRoute permission="rfx.manage">
      <div className="mx-auto max-w-3xl space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">RFx builder</h1>
          <p className="text-sm text-muted-foreground">Structured sections, scoring rubrics, and AI-assisted scope checks.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Basics</CardTitle>
            <CardDescription>Publish-ready metadata for downstream analytics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g., Facilities management — EMEA" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Input id="type" placeholder="RFI / RFP / RFQ / Auction" />
            </div>
            <Button
              onClick={async () => {
                await mockDelay(600);
                toast.success("Draft saved");
                router.push("/rfx");
              }}
            >
              Save draft
            </Button>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
