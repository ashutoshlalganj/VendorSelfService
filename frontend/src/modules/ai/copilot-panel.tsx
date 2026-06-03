"use client";

import { Sparkles, TrendingUp, AlertCircle, MessageSquare, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { AiInsightList } from "@/modules/ai/ai-insight-list";

export function CopilotPanel() {
  return (
    <ScrollArea className="h-[calc(100vh-8rem)] pe-2">
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
          <Sparkles className="mt-0.5 h-5 w-5 text-primary" />
          <div className="space-y-1">
            <p className="text-sm font-semibold">Executive briefing</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Spend velocity is stable, but verification backlog is concentrating in sanctions and bank review. Prioritize
              Helios Materials and NovaPrint for rapid turnaround to preserve supplier performance commitments.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              Opportunity radar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              AI identifies a $1.2M opportunity by consolidating packaging logistics under one global supplier and
              improving invoice match automation for recurring contracts.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Spend</Badge>
              <Badge variant="secondary">Operations</Badge>
              <Badge variant="secondary">AI</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertCircle className="h-4 w-4 text-amber-500" />
              Risk watch
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <AiInsightList
              items={[
                "Helios Materials is flagged for sanctions screening after a second-party intelligence alert.",
                "Vertex Manufacturing has a 78 risk score due to elevated delivery variance and contract expiry.",
                "Bank verification throttle may delay payment processing for April invoices.",
              ]}
            />
            <Separator />
            <p className="text-xs">
              Model confidence: <span className="font-medium text-foreground">0.88</span> · Training refresh: 12h ago
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Compliance assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <AiInsightList
              items={[
                "A new COI template is required for Q3 packaging renewals.",
                "Tax registration mismatch resolved for Northwind Logistics in Germany.",
                "Supplier ESG attestation is due within 11 days for RFQ-044 participation.",
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageSquare className="h-4 w-4 text-primary" />
              Suggested actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 ps-4 text-sm text-muted-foreground">
              <li>Send updated compliance certificates for PO-99144 before the next invoice batch.</li>
              <li>Respond to the latest Acme Q&A note on RFP-118 within 24 hours.</li>
              <li>Confirm ASN progress for carrier DHL to avoid a hold on June payments.</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
