"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function VendorAnnouncementsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Announcements</h1>
        <p className="text-sm text-muted-foreground">Customer broadcasts and policy changes.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Q3 sourcing calendar published</CardTitle>
          <CardDescription>Posted 3 days ago</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Key category reviews move one week earlier to accommodate fiscal close activities.
        </CardContent>
      </Card>
    </div>
  );
}
