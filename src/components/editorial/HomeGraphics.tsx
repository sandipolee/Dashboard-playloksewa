"use client";

import { useEffect, useState } from "react";
import { Hand, Moon, Sun, Sunrise } from "lucide-react";

/**
 * TargetBullseyeIllustration matching DESIGN.md section 5:
 * Red and white concentric archery rings, gold bullseye core (#F59E0B),
 * and an Azure (#0C96EC) arrow.
 */
export function TargetBullseyeIllustration({
  className = "w-24 h-24",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Red Ring */}
      <circle cx="56" cy="64" r="42" fill="#EF4444" />
      {/* White Ring */}
      <circle cx="56" cy="64" r="32" fill="#FFFFFF" />
      {/* Inner Red Ring */}
      <circle cx="56" cy="64" r="22" fill="#EF4444" />
      {/* White Inner Ring */}
      <circle cx="56" cy="64" r="13" fill="#FFFFFF" />
      {/* Gold Bullseye Core */}
      <circle cx="56" cy="64" r="7" fill="#F59E0B" />

      {/* Azure Arrow Shaft */}
      <path
        d="M56 64L104 16"
        stroke="#0C96EC"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Arrow Fletching */}
      <path
        d="M94 14L104 16L106 26"
        stroke="#0C96EC"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M86 22L95 23L97 32"
        stroke="#38BDF8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrow Tip Embedded in Bullseye */}
      <circle cx="56" cy="64" r="2.8" fill="#0979C2" />
    </svg>
  );
}

/**
 * Dynamic time-of-day greeting banner matching DESIGN.md section 5.
 */
export function DynamicGreetingBanner({
  userName = "Aspirant",
  className = "",
}: {
  userName?: string;
  className?: string;
}) {
  const [period, setPeriod] = useState<"morning" | "afternoon" | "evening">(
    "morning"
  );

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setPeriod("morning");
    } else if (hour >= 12 && hour < 17) {
      setPeriod("afternoon");
    } else {
      setPeriod("evening");
    }
  }, []);

  const label =
    period === "morning"
      ? "Good Morning"
      : period === "afternoon"
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div
      className={`animate-settle flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-surface border border-border shadow-card dark:shadow-none ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-full bg-subtle flex items-center justify-center shrink-0">
          {period === "morning" ? (
            <Sunrise className="h-4 w-4 text-warning" />
          ) : period === "afternoon" ? (
            <Sun className="h-4 w-4 text-warning" />
          ) : (
            <Moon className="h-4 w-4 text-brand-fg" />
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-fg-primary tracking-tight truncate">
              {label}, {userName}!
            </p>
            <Hand className="h-4 w-4 text-warning shrink-0" />
          </div>
          <p className="text-xs text-fg-secondary truncate">
            Let&apos;s keep going towards your goal.
          </p>
        </div>
      </div>
    </div>
  );
}
