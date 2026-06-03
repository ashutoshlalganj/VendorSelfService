"use client";

import Link from "next/link";
import { Database, BookOpen, Shield, Leaf, Factory } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tiles = [
  { href: "/master-data/taxonomies", title: "Vendor taxonomies", desc: "UNSPSC-aligned category trees & mappings.", icon: Database },
  { href: "/master-data/compliance-documents", title: "Compliance document library", desc: "Controlled templates & attestations.", icon: BookOpen },
  { href: "/master-data/risk-models", title: "Risk scoring models", desc: "Weight packs, thresholds, and overrides.", icon: Shield },
  { href: "/master-data/esg-templates", title: "ESG templates", desc: "Carbon, labor, and governance questionnaires.", icon: Leaf },
  { href: "/master-data/industry-templates", title: "Industry vendor templates", desc: "Prebuilt onboarding & RFx shells.", icon: Factory },
] as const;

export default function MasterDataHubPage() {
  return (
    <ProtectedRoute permission="master_data.view">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Master data</h1>
          <p className="text-sm text-muted-foreground">
            Governed reference data powering segmentation, compliance, and AI scoring across the tenant.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tiles.map((t) => {
            const Icon = t.icon;
            return (
              <Card key={t.href} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">{t.title}</CardTitle>
                  </div>
                  <CardDescription>{t.desc}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button asChild variant="outline" size="sm">
                    <Link href={t.href}>Open</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </ProtectedRoute>
  );
}
