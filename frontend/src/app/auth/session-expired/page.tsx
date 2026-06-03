"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SessionExpiredPage() {
  const { t } = useTranslation();
  const setSessionExpired = useAuthStore((s) => s.setSessionExpired);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle>{t("auth.sessionExpired")}</CardTitle>
          <CardDescription>For your protection, we signed you out after a period of inactivity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full" asChild>
            <Link
              href="/login"
              onClick={() => {
                setSessionExpired(false);
              }}
            >
              Sign in again
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
