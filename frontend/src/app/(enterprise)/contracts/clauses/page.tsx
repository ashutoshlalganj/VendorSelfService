"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const clauses = [
  { id: "CL-001", title: "Limitation of liability", owner: "Legal", risk: "Medium" },
  { id: "CL-014", title: "Data processing & subprocessors", owner: "Privacy", risk: "High" },
  { id: "CL-022", title: "Audit rights", owner: "Finance", risk: "Low" },
];

export default function ClauseLibraryPage() {
  return (
    <ProtectedRoute permission="contracts.view">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Clause library</h1>
          <p className="text-sm text-muted-foreground">Clause-level risk scoring with AI-assisted fallback language.</p>
        </div>
        <Input placeholder="Search clauses…" className="max-w-md" />
        <div className="grid gap-3">
          {clauses.map((c) => (
            <Card key={c.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {c.id} · {c.title}
                </CardTitle>
                <CardDescription>
                  Owner: {c.owner} · Risk tier: {c.risk}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                AI recommends standard position with carve-outs for regulated subsidiaries in-scope for this tenant.
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
