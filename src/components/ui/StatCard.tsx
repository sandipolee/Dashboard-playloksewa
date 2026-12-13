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
  brand: "bg-brand-soft text-brand-fg",
  success: "bg-success-soft text-success-fg",
  warning: "bg-warning-soft text-warning-fg",
  info: "bg-info-soft text-info-fg",
  neutral: "bg-subtle text-fg-secondary",
};

/** Editorial paper KPI card matching DESIGN.md elevation and typography. */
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
        "bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none transition-all hover:shadow-card-hover dark:hover:border-border-strong flex items-start justify-between gap-4",
        className
      )}
    >
      <div className="min-w-0">
        <p className="text-[10.5px] font-bold text-fg-muted uppercase tracking-[0.09em] mb-2 truncate">
          {label}
        </p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-fg-primary font-mono tracking-tight tabular-nums leading-none">
            {value}
          </p>
          {trend && (
            <span className="text-xs font-bold text-success-fg font-mono tabular-nums">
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
          "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
          toneStyles[tone]
        )}
      >
        {icon}
      </div>
    </div>
  );
}
