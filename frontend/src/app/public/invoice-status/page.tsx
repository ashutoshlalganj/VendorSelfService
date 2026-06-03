"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockDelay } from "@/services/mock-delay";

export default function PublicInvoiceStatusPage() {
  const [invoice, setInvoice] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [msg, setMsg] = React.useState<string | null>(null);

  const run = async () => {
    await mockDelay(600);
    if (otp.length < 4) {
      setMsg("OTP required.");
      return;
    }
    setMsg(`Invoice ${invoice || "INV-77821"} — approved for payment batch PB-204 (simulated).`);
  };

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>Invoice status check</CardTitle>
          <CardDescription>Secure supplier self-service with OTP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="Invoice number" value={invoice} onChange={(e) => setInvoice(e.target.value)} />
          <Input placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <Button className="w-full" onClick={run}>
            Lookup
          </Button>
          {msg ? <p className="text-sm text-muted-foreground">{msg}</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}
