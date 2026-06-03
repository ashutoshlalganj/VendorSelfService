"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { useAuthStore } from "@/stores/auth-store";
import { getHomeRouteForRole } from "@/config/role-home";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function OtpPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const verifyOtp = useAuthStore((s) => s.verifyOtp);
  const user = useAuthStore((s) => s.user);
  const [code, setCode] = React.useState("");

  const submit = async () => {
    const ok = await verifyOtp(code || "123456");
    if (!ok) {
      toast.error("Invalid code");
      return;
    }
    toast.success("Verified");
    router.replace(getHomeRouteForRole(user?.role ?? "client_admin"));
  };

  return (
    <AuthShell
      title={t("auth.otp")}
      subtitle="Enter the 6-digit code from your email or authenticator. Any 4+ digit code works in demo mode."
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
          inputMode="numeric"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="123456"
          className="h-12 text-center text-lg tracking-[0.3em]"
        />
        <Button className="w-full h-11" onClick={submit}>
          Continue to workspace
        </Button>
        <Button variant="ghost" className="w-full" onClick={() => toast.message("New code sent (simulated)")}>
          Resend code
        </Button>
      </div>
    </AuthShell>
  );
}
