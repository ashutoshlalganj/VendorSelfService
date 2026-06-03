"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { mockDelay } from "@/services/mock-delay";
import { useTranslation } from "@/hooks/use-translation";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const submit = async () => {
    if (!email.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    setLoading(true);
    await mockDelay(700);
    setLoading(false);
    toast.success("Reset link sent (simulated)");
  };

  return (
    <AuthShell
      title={t("auth.forgot")}
      subtitle="We will email a secure reset link to the address on file. Link expires in 15 minutes."
      footer={
        <p className="text-center text-xs text-muted-foreground">
          <Link href="/login" className="underline hover:text-foreground">
            Back to sign in
          </Link>
        </p>
      }
    >
      <div className="space-y-4">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="h-11"
        />
        <Button className="w-full h-11" disabled={loading} onClick={submit}>
          {loading ? t("common.loading") : t("auth.reset")}
        </Button>
      </div>
    </AuthShell>
  );
}
