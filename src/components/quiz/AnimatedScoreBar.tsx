"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeContext";
import { getSpectrumColor } from "@/lib/scoreColor";

interface AnimatedScoreBarProps {
  percentage: number;
  height?: number;
  className?: string;
}

/**
 * Animated horizontal pill bar with 750ms ease-out fill and dynamic
 * Red -> Amber -> Green spectrum color interpolation (DESIGN.md section 4).
 */
export function AnimatedScoreBar({
  percentage,
  height = 8,
  className = "",
}: AnimatedScoreBarProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const clamped = Math.max(0, Math.min(100, percentage));
  const [widthPct, setWidthPct] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setWidthPct(clamped);
    });
    return () => cancelAnimationFrame(id);
  }, [clamped]);

  const { color } = getSpectrumColor(clamped / 100, isDark);

  return (
    <div
      className={`w-full rounded-full bg-subtle overflow-hidden ${className}`}
      style={{ height }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${widthPct}%`,
          backgroundColor: color,
          transition: "width 750ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}
