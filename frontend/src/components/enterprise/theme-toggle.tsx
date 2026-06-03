"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeStore, type ThemeMode } from "@/stores/theme-store";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const cycle: ThemeMode[] = ["light", "dark", "system"];

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useThemeStore((s) => s.theme);
  const resolved = useThemeStore((s) => s.resolved);
  const setTheme = useThemeStore((s) => s.setTheme);

  const next = () => {
    const idx = cycle.indexOf(theme);
    setTheme(cycle[(idx + 1) % cycle.length]);
  };

  const label =
    theme === "system"
      ? `System (${resolved})`
      : theme === "dark"
        ? "Dark mode"
        : "Light mode";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("relative h-9 w-9 transition-transform hover:scale-105", className)}
          onClick={next}
          aria-label={label}
        >
          <Sun
            className={cn(
              "h-[1.15rem] w-[1.15rem] transition-all duration-300",
              resolved === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
            )}
          />
          <Moon
            className={cn(
              "absolute h-[1.15rem] w-[1.15rem] transition-all duration-300",
              resolved === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
            )}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label} — click to switch</TooltipContent>
    </Tooltip>
  );
}
