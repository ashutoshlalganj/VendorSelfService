"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth-store";

export default function MfaPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const completeMfa = useAuthStore((s) => s.completeMfa);

  return (
    <AuthShell
      title={t("auth.mfa")}
      subtitle="Approve this sign-in from your authenticator app, then continue to OTP verification."
      footer={
        <p className="text-center text-xs text-muted-foreground">
          <Link href="/login" className="underline hover:text-foreground">
            Back to sign in
          </Link>
        </p>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm text-muted-foreground">
          <Shield className="h-5 w-5 shrink-0 text-primary" />
          Push notification sent to your registered device (simulated).
        </div>
        <Input placeholder="Authenticator code (optional)" />
        <Button
          className="w-full"
          onClick={() => {
            completeMfa();
            toast.success("MFA approved");
            router.push("/auth/otp");
          }}
        >
          Approve & continue
        </Button>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/auth/otp">Use SMS / email OTP instead</Link>
        </Button>
      </div>
    </AuthShell>
  );
}
