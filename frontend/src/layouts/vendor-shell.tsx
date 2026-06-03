"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Bot, Building2, Globe, LogOut, Menu, PanelRight, Sparkles } from "lucide-react";
import { vendorNav } from "@/config/navigation";
import { filterNav } from "@/lib/nav-filter";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useThemeStore } from "@/stores/theme-store";
import { useTranslation } from "@/hooks/use-translation";
import { ThemeToggle } from "@/components/enterprise/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CopilotPanel } from "@/modules/ai/copilot-panel";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function VendorShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, locale } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const resolved = useThemeStore((s) => s.resolved);
  const [open, setOpen] = React.useState(false);
  const [copilotOpen, setCopilotOpen] = React.useState(false);
  const sheetSide = locale === "ar" ? "right" : "left";

  const sections = React.useMemo(() => {
    if (!user) return [];
    return filterNav(user.role, vendorNav);
  }, [user]);

  const renderNav = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-white dark:bg-slate-950">
      <div className="border-b border-teal-100 bg-gradient-to-r from-teal-50 to-white px-4 py-5 dark:border-teal-900/30 dark:from-teal-950/40 dark:to-slate-950">
        <Badge variant="outline" className="mb-2 gap-1 border-teal-200 text-teal-700 dark:border-teal-800 dark:text-teal-300">
          <Sparkles className="h-3 w-3" />
          Supplier portal
        </Badge>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("nav.vendorPortal")}</p>
        <p className="mt-1 text-lg font-semibold leading-tight text-slate-900 dark:text-white">{user?.tenantName}</p>
      </div>
      <ScrollArea className="flex-1 px-2 py-3">
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.labelKey} className="space-y-1">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t(section.labelKey)}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon;
                const cleanHref = item.href.split("?")[0];
                const active = pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => onNavigate?.()}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors",
                      active
                        ? "bg-teal-600 text-white shadow-sm"
                        : "text-slate-700 hover:bg-teal-50 dark:text-slate-300 dark:hover:bg-teal-950/50",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t(item.labelKey)}</span>
                    {item.badge ? (
                      <Badge variant={active ? "secondary" : "outline"} className="ms-auto h-5 px-1.5 text-[10px]">
                        {item.badge}
                      </Badge>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </ScrollArea>
      <Separator />
      <div className="space-y-2 p-3">
        {user?.role !== "vendor_user" ? (
          <Button asChild variant="outline" className="w-full justify-start gap-2">
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              <PanelRight className="h-4 w-4" />
              Procurement app
            </Link>
          </Button>
        ) : null}
        <Button asChild variant="ghost" className="w-full justify-start gap-2">
          <Link href="/public/onboard" onClick={() => setOpen(false)}>
            <Globe className="h-4 w-4" />
            {t("nav.publicBot")}
          </Link>
        </Button>
      </div>
    </div>
  );

  return (
    <div className={cn("flex min-h-screen", resolved === "dark" ? "bg-slate-950" : "bg-slate-50")}>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-e border-slate-200 bg-white shadow-sm lg:block dark:border-white/10 dark:bg-slate-950">
        {renderNav()}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-slate-200/80 bg-white/90 px-3 backdrop-blur sm:px-4 dark:border-white/10 dark:bg-slate-950/90">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={sheetSide} className="w-[280px] p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Vendor navigation</SheetTitle>
              </SheetHeader>
              {renderNav(() => setOpen(false))}
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white shadow-sm">
              <Building2 className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">VertexLink Vendor Cloud</p>
              <p className="truncate text-xs text-muted-foreground">{user?.name}</p>
            </div>
          </div>
          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            <Button variant="outline" size="sm" className="hidden gap-2 sm:inline-flex" onClick={() => setCopilotOpen(true)}>
              <Bot className="h-4 w-4" />
              AI assist
            </Button>
            <Button variant="ghost" size="icon" className="relative sm:hidden" onClick={() => setCopilotOpen(true)}>
              <Bot className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link href="/vendor/communications">
                <Bell className="h-5 w-5" />
              </Link>
            </Button>
            <ThemeToggle />
            <Avatar className="h-8 w-8">
              <AvatarFallback>{user ? initials(user.name) : "?"}</AvatarFallback>
            </Avatar>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                logout();
                router.push("/login");
              }}
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>
        <main className="flex-1 px-3 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>

      <Sheet open={copilotOpen} onOpenChange={setCopilotOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Supplier AI assistant
            </SheetTitle>
          </SheetHeader>
          <CopilotPanel />
        </SheetContent>
      </Sheet>
    </div>
  );
}
