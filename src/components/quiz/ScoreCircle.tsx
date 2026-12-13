"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeContext";
import { getSpectrumColor } from "@/lib/scoreColor";

interface ScoreCircleProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

/**
 * Animated circular score gauge with 750ms ease-out sweep and dynamic
 * Red -> Amber -> Green spectrum color interpolation (DESIGN.md section 4 & 6.6).
 */
export function ScoreCircle({
  percentage,
  size = 136,
  strokeWidth = 10,
}: ScoreCircleProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const clamped = Math.max(0, Math.min(100, percentage));
  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setAnimatedPct(clamped);
    });
    return () => cancelAnimationFrame(id);
  }, [clamped]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedPct / 100) * circumference;

  const { color } = getSpectrumColor(clamped / 100, isDark);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--bg-subtle))"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition:
              "stroke-dashoffset 750ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-2xl font-bold font-mono tabular-nums tracking-tight"
          style={{ color }}
        >
          {clamped.toFixed(0)}%
        </span>
        <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted mt-0.5">
          Score
        </span>
      </div>
    </div>
  );
}
