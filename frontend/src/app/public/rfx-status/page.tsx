"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockDelay } from "@/services/mock-delay";

export default function PublicRfxStatusPage() {
  const [code, setCode] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [result, setResult] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const run = async () => {
    setLoading(true);
    await mockDelay(700);
    setLoading(false);
    if (otp.length < 4) {
      setResult("OTP required (enter any 4+ digits).");
      return;
    }
    setResult("RFP-118 — status: evaluation window open. Next milestone: vendor Q&A lock in 5 days.");
  };

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>RFx status check</CardTitle>
          <CardDescription>OTP-gated lookup for invited suppliers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="RFx reference" value={code} onChange={(e) => setCode(e.target.value)} />
          <Input placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <Button className="w-full" onClick={run} disabled={loading}>
            {loading ? "Checking…" : "Check status"}
          </Button>
          {result ? (
            <div className="rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground">
              <Badge variant="outline" className="mb-2">
                Result
              </Badge>
              <p>{result}</p>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
