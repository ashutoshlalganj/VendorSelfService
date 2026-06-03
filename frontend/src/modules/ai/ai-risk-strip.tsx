import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function AiRiskStrip({
  level,
  label,
  detail,
}: {
  level: "low" | "medium" | "high";
  label: string;
  detail: string;
}) {
  const tone =
    level === "high"
      ? "border-destructive/40 bg-destructive/10 text-destructive"
      : level === "medium"
        ? "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-100"
        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100";
  return (
    <div className={cn("flex gap-3 rounded-lg border p-3 text-sm", tone)}>
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p className="font-semibold">{label}</p>
        <p className="mt-1 opacity-90">{detail}</p>
      </div>
    </div>
  );
}
