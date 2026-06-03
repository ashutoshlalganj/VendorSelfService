"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bot,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  PanelLeft,
  UserCircle,
} from "lucide-react";
import { getRoleNavigation } from "@/config/navigation";
import { filterNav } from "@/lib/nav-filter";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useLocaleStore } from "@/stores/locale-store";
import { useThemeStore } from "@/stores/theme-store";
import { useNotificationStore } from "@/stores/notification-store";
import { useTranslation } from "@/hooks/use-translation";
import { ROLE_LABELS } from "@/config/roles";
import { getHomeRouteForRole } from "@/config/role-home";
import { getRoleTheme, isOpsRole, prefersDarkShell } from "@/config/role-themes";
import { ThemeToggle } from "@/components/enterprise/theme-toggle";
import { CommandPalette } from "@/components/enterprise/command-palette";
import type { RoleId } from "@/types";
import { can } from "@/lib/rbac";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CopilotPanel } from "@/modules/ai/copilot-panel";
import { PermissionGate } from "@/components/PermissionGate";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function EnterpriseShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, locale } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const setRole = useAuthStore((s) => s.setRole);
  const resolved = useThemeStore((s) => s.resolved);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const notifications = useNotificationStore((s) => s.items);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const markRead = useNotificationStore((s) => s.markRead);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const sheetSide = locale === "ar" ? "right" : "left";
  const [copilotOpen, setCopilotOpen] = React.useState(false);

  const role = user?.role ?? "client_admin";
  const roleTheme = getRoleTheme(role);
  const isOps = isOpsRole(role);
  const isViewer = roleTheme.variant === "executive";
  const isSecurity = roleTheme.variant === "security";
  const isFinance = roleTheme.variant === "finance";
  const isSupport = roleTheme.variant === "support";
  const sections = React.useMemo(() => {
    if (!user) return [];
    return filterNav(user.role, getRoleNavigation(user.role));
  }, [user]);

  const unread = notifications.filter((n) => !n.read).length;
  const workspaceLabel = roleTheme.workspaceLabel;
  const useDarkChrome = prefersDarkShell(role, resolved);
  const isDark = resolved === "dark";

  const roleSurface = useDarkChrome ? roleTheme.sidebarDark : roleTheme.sidebarLight;

  const renderNav = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 py-5">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold shadow-sm", roleTheme.logoClass)}>
          VL
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold leading-tight">{roleTheme.productName}</p>
          <p className={cn("truncate text-xs", useDarkChrome ? "text-slate-400" : "text-muted-foreground")}>{workspaceLabel}</p>
        </div>
      </div>
      <Separator className={cn(useDarkChrome ? "bg-white/10" : "")} />
      <ScrollArea className="flex-1 px-2 py-3">
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.labelKey} className="space-y-1">
              <p className={cn("px-2 text-[11px] font-semibold uppercase tracking-wide", useDarkChrome ? "text-slate-500" : "text-muted-foreground")}>
                {t(section.labelKey)}
              </p>
              <div className="space-y-0.5">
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
                        "group flex items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors",
                        useDarkChrome ? "hover:bg-white/8" : "hover:bg-muted",
                        active &&
                          (useDarkChrome
                            ? isOps
                              ? "bg-emerald-400/12 text-emerald-100 ring-1 ring-emerald-400/20"
                              : isSecurity
                                ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/25"
                                : "bg-white/10 text-white"
                            : isFinance
                              ? "bg-emerald-600/10 text-emerald-800 font-semibold dark:text-emerald-100"
                              : isSupport
                                ? "bg-violet-600/10 text-violet-800 font-semibold dark:text-violet-100"
                                : "bg-primary/10 text-primary font-semibold"),
                        !active &&
                          (useDarkChrome ? "text-slate-300" : "text-foreground/80"),
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-90" />
                      <span className="truncate">{t(item.labelKey)}</span>
                      {item.badge ? (
                        <Badge variant={useDarkChrome ? "outline" : "secondary"} className="ms-auto h-5 px-1.5 text-[10px]">
                          {item.badge}
                        </Badge>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <Separator className={cn(useDarkChrome ? "bg-white/10" : "")} />
      <div className="space-y-2 p-3">
        {user && can(user.role, "vendor_portal.access") ? (
          <Button 
            asChild 
            variant={isDark ? "secondary" : "outline"} 
            className={cn("w-full justify-start gap-2", isDark ? "bg-white/10 text-white hover:bg-white/15" : "")}
          >
            <Link href="/vendor/dashboard" onClick={() => setMobileOpen(false)}>
              <PanelLeft className="h-4 w-4" />
              {t("nav.vendorPortal")}
            </Link>
          </Button>
        ) : null}
        <Button 
          asChild 
          variant="outline" 
          className={cn("w-full justify-start gap-2", isDark ? "border-white/15 bg-transparent text-white hover:bg-white/10" : "")}
        >
          <Link href="/public/onboard" onClick={() => setMobileOpen(false)}>
            <Globe className="h-4 w-4" />
            {t("nav.publicBot")}
          </Link>
        </Button>
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "flex min-h-screen text-foreground",
        isSecurity && "bg-stone-950",
        isOps && useDarkChrome && "bg-slate-950",
        isViewer && useDarkChrome && "bg-slate-950",
        !useDarkChrome && "bg-white",
      )}
    >
      <aside className={cn("sticky top-0 hidden h-screen w-72 shrink-0 border-e lg:block", useDarkChrome ? "border-white/10" : "border-border", roleSurface)}>
        {renderNav()}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className={cn(
            "sticky top-0 z-40 border-b backdrop-blur",
            useDarkChrome ? roleTheme.headerDark : "border-border/80 bg-white/90",
          )}
        >
          <div className="flex h-14 items-center gap-2 px-3 sm:px-4">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={sheetSide} className="w-[280px] border-e border-white/10 bg-[hsl(var(--sidebar))] p-0 text-[hsl(var(--sidebar-foreground))]">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                {renderNav(() => setMobileOpen(false))}
              </SheetContent>
            </Sheet>

            <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
              <span className={cn("font-medium", useDarkChrome && "text-inherit opacity-90")}>{workspaceLabel}</span>
              <span className="opacity-50">/</span>
              <span className="truncate">{user?.tenantName}</span>
              <Badge variant={useDarkChrome ? "outline" : "secondary"} className="ms-2">
                {user ? ROLE_LABELS[user.role] : ""}
              </Badge>
            </div>

            <div className="ms-auto flex items-center gap-1 sm:gap-2">
              <CommandPalette />
              <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-2" onClick={() => setCopilotOpen(true)}>
                <Bot className="h-4 w-4" />
                {t("ai.copilot")}
              </Button>
              <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setCopilotOpen(true)}>
                <Bot className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {unread > 0 ? (
                      <span className="absolute end-1 top-1 h-2 w-2 rounded-full bg-destructive" />
                    ) : null}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span>Notifications</span>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => markAllRead()}>
                      Mark all read
                    </Button>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <ScrollArea className="h-64">
                    <div className="space-y-1 p-1">
                      {notifications.map((n) => (
                        <DropdownMenuItem
                          key={n.id}
                          className="flex flex-col items-start gap-1 whitespace-normal"
                          onClick={() => {
                            markRead(n.id);
                            if (n.href) router.push(n.href);
                          }}
                        >
                          <div className="flex w-full items-start justify-between gap-2">
                            <p className="text-sm font-medium leading-snug">{n.title}</p>
                            {!n.read ? <Badge variant="secondary" className="shrink-0">New</Badge> : null}
                          </div>
                          <p className="text-xs text-muted-foreground leading-snug">{n.body}</p>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </ScrollArea>
                  <PermissionGate permission="notifications.view">
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/notifications" className="cursor-pointer">
                        View all in notification center
                      </Link>
                    </DropdownMenuItem>
                  </PermissionGate>
                </DropdownMenuContent>
              </DropdownMenu>

              <Select value={locale} onValueChange={(v) => setLocale(v as "en" | "ar")}>
                <SelectTrigger className="h-9 w-[110px] border-dashed">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{t("locale.en")}</SelectItem>
                  <SelectItem value="ar">{t("locale.ar")}</SelectItem>
                </SelectContent>
              </Select>

              <ThemeToggle />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{user ? initials(user.name) : "?"}</AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-[140px] truncate text-sm font-medium md:inline">{user?.name}</span>
                    <ChevronDown className="hidden h-4 w-4 opacity-60 sm:inline" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col gap-0.5">
                      <span>{user?.name}</span>
                      <span className="text-xs font-normal text-muted-foreground">{user?.email}</span>
                      <Badge variant="outline" className="mt-1 w-fit">
                        {user ? ROLE_LABELS[user.role] : ""}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <UserCircle className="h-4 w-4" />
                      {t("nav.profile")}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs text-muted-foreground">{t("rbac.switchRole")}</DropdownMenuLabel>
                  {(Object.keys(ROLE_LABELS) as RoleId[]).map((role) => (
                    <DropdownMenuItem
                      key={role}
                      onClick={() => {
                        setRole(role);
                        router.push(getHomeRouteForRole(role));
                      }}
                    >
                      {ROLE_LABELS[role]}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      logout();
                      router.push("/login");
                    }}
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className={cn("flex-1 px-3 py-6 sm:px-6 lg:px-8", useDarkChrome ? roleTheme.mainDark : "bg-white text-foreground")}>{children}</main>
      </div>

      <Sheet open={copilotOpen} onOpenChange={setCopilotOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              {t("ai.copilot")}
            </SheetTitle>
          </SheetHeader>
          <CopilotPanel />
        </SheetContent>
      </Sheet>
    </div>
  );
}
