"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LockKeyhole, ShieldAlert, UserRoundPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/stores/auth-store";
import { ROLE_LABELS } from "@/config/roles";

export default function ForbiddenPage() {
  const user = useAuthStore((s) => s.user);
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.14),transparent_35%),hsl(var(--background))] px-4 py-12">
      <Card className="w-full max-w-2xl overflow-hidden border-primary/20 shadow-xl">
        <CardHeader className="border-b bg-muted/30 text-center">
          <motion.div
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary"
            animate={{ rotate: [0, -4, 4, 0], scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 2.4 }}
          >
            <LockKeyhole className="h-8 w-8" />
          </motion.div>
          <Badge variant="outline" className="mx-auto w-fit">Audit reference VX-403-RBAC</Badge>
          <CardTitle className="mt-3 text-2xl">Access requires elevated permission</CardTitle>
          <CardDescription>
            Your current role can view only the modules assigned by tenant policy and global RBAC inheritance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border p-4">
              <ShieldAlert className="h-5 w-5 text-primary" />
              <p className="mt-3 text-sm font-medium">Active role</p>
              <p className="text-sm text-muted-foreground">{user ? ROLE_LABELS[user.role] : "Unauthenticated"}</p>
            </div>
            <div className="rounded-lg border p-4">
              <UserRoundPlus className="h-5 w-5 text-primary" />
              <p className="mt-3 text-sm font-medium">Admin contact</p>
              <p className="text-sm text-muted-foreground">security-admin@vertexlink.local</p>
            </div>
          </div>
          <div className="rounded-lg border bg-primary/5 p-4 text-sm text-muted-foreground">
            Request access opens a simulated approval workflow with manager approval, policy simulation, audit logging, and least-privilege recommendation.
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button className="flex-1" onClick={() => alert("Access request submitted with audit reference and manager approval workflow.")}>Request access</Button>
            <Button asChild variant="outline" className="flex-1">
              <Link href={user?.role === "vendor_user" ? "/vendor/dashboard" : user?.role === "super_admin" ? "/platform/dashboard" : "/dashboard"}>Return to workspace</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
