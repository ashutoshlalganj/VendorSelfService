"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command, Search } from "lucide-react";
import { getRoleNavigation, type NavItem } from "@/config/navigation";
import { filterNav } from "@/lib/nav-filter";
import { useAuthStore } from "@/stores/auth-store";
import { useTranslation } from "@/hooks/use-translation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type NavCommand = {
  href: string;
  labelKey: string;
  badge?: string;
};

function flattenNav(items: NavItem[]): NavCommand[] {
  return items.map((item) => ({
    href: item.href.split("?")[0],
    labelKey: item.labelKey,
    badge: item.badge,
  }));
}

export function CommandPalette() {
  const router = useRouter();
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const commands = React.useMemo(() => {
    if (!user) return [];
    const sections = filterNav(user.role, getRoleNavigation(user.role));
    const nav = flattenNav(sections.flatMap((s) => s.items));
    const extras: NavCommand[] = [
      { href: "/profile", labelKey: "nav.profile" },
      { href: "/notifications", labelKey: "nav.notifications" },
    ];
    const merged = [...nav, ...extras];
    const seen = new Set<string>();
    return merged.filter((c) => {
      if (seen.has(c.href)) return false;
      seen.add(c.href);
      return true;
    });
  }, [user]);

  const filtered = commands.filter((c) =>
    t(c.labelKey).toLowerCase().includes(query.toLowerCase()),
  );

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-md border border-dashed px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted/60 md:inline-flex"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Search</span>
        <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl">
          <DialogHeader className="border-b px-4 py-3">
            <DialogTitle className="flex items-center gap-2 text-base">
              <Command className="h-4 w-4" />
              Command palette
            </DialogTitle>
            <DialogDescription>Jump to any module, dashboard, or settings view.</DialogDescription>
          </DialogHeader>
          <div className="border-b px-3 py-2">
            <Input
              autoFocus
              placeholder="Search navigation…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length ? (
              filtered.map((cmd) => (
                <button
                  key={cmd.href}
                  type="button"
                  onClick={() => go(cmd.href)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted",
                  )}
                >
                  <span className="font-medium">{t(cmd.labelKey)}</span>
                  {cmd.badge ? (
                    <Badge variant="secondary" className="text-[10px]">
                      {cmd.badge}
                    </Badge>
                  ) : null}
                </button>
              ))
            ) : (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matching routes</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
