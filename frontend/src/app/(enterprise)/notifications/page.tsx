"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useNotificationStore } from "@/stores/notification-store";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function NotificationsCenterPage() {
  const router = useRouter();
  const items = useNotificationStore((s) => s.items);
  const markRead = useNotificationStore((s) => s.markRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);

  return (
    <ProtectedRoute permission="notifications.view">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
            <p className="text-sm text-muted-foreground">Operational signals, SLAs, and workflow events.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => markAllRead()}>
            Mark all read
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Inbox</CardTitle>
            <CardDescription>{items.filter((n) => !n.read).length} unread</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[min(70vh,520px)]">
              <div className="divide-y">
                {items.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className="flex w-full flex-col gap-1 px-4 py-3 text-start transition-colors hover:bg-muted/50"
                    onClick={() => {
                      markRead(n.id);
                      if (n.href) router.push(n.href);
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{n.title}</span>
                      {!n.read ? <Badge variant="secondary">New</Badge> : null}
                    </div>
                    <p className="text-sm text-muted-foreground">{n.body}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(n.at)}</p>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
        <Separator />
        <p className="text-center text-xs text-muted-foreground">
          Preferences are simulated —{" "}
          <Link href="/settings" className="text-primary underline-offset-4 hover:underline">
            open settings
          </Link>
        </p>
      </div>
    </ProtectedRoute>
  );
}
