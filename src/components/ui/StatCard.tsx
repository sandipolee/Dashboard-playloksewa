import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type StatTone = "brand" | "success" | "warning" | "info" | "neutral";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  trend?: string;
  icon: ReactNode;
  tone?: StatTone;
  className?: string;
}

const toneStyles: Record<StatTone, string> = {
  brand: "bg-brand-soft text-brand-fg border-brand/15",
  success: "bg-success-soft text-success-fg border-success/15",
  warning: "bg-warning-soft text-warning-fg border-warning/15",
  info: "bg-info-soft text-info-fg border-info/15",
  neutral: "bg-subtle text-fg-secondary border-border",
};

/** Clean SaaS KPI card with tabular figures and tinted icon slot. */
export function StatCard({
  label,
  value,
  subtext,
  trend,
  icon,
  tone = "brand",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-border rounded-xl p-5 shadow-card transition-all hover:shadow-card-hover flex items-start justify-between gap-4",
        className
      )}
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-fg-muted uppercase tracking-wider mb-1.5 truncate">
          {label}
        </p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-fg-primary font-headline tracking-tight tabular-nums leading-none">
            {value}
          </p>
          {trend && (
            <span className="text-xs font-semibold text-success-fg tabular-nums">
              {trend}
            </span>
          )}
        </div>
        {subtext && (
          <p className="text-xs text-fg-secondary mt-2 truncate">{subtext}</p>
        )}
      </div>

      <div
        className={cn(
          "h-10 w-10 rounded-xl border flex items-center justify-center shrink-0",
          toneStyles[tone]
        )}
      >
        {icon}
      </div>
    </div>
  );
}
