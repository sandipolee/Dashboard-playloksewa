"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeContext";
import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/** Toggle between Light and Dark brightness modes. */
export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-fg-secondary shadow-card dark:shadow-none transition-colors hover:bg-subtle hover:text-fg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-warning" />
      ) : (
        <Moon className="h-4 w-4 text-fg-primary" />
      )}
      {showLabel && <span>{isDark ? "Light" : "Dark"}</span>}
    </button>
  );
}

interface ColorStyleToggleProps {
  className?: string;
  showLabel?: boolean;
}

/** Toggle between Minimal (monochrome) and Colorful (Azure #0C96EC) color styles. */
export function ColorStyleToggle({
  className,
  showLabel = false,
}: ColorStyleToggleProps) {
  const { colorStyle, toggleColorStyle } = useTheme();
  const isColorful = colorStyle === "colorful";

  return (
    <button
      type="button"
      onClick={toggleColorStyle}
      aria-label={
        isColorful ? "Switch to Minimal style" : "Switch to Colorful style"
      }
      title={
        isColorful
          ? "Color Style: Colorful (Azure). Click for Minimal."
          : "Color Style: Minimal. Click for Colorful (Azure)."
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-fg-secondary shadow-card dark:shadow-none transition-colors hover:bg-subtle hover:text-fg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        className
      )}
    >
      {isColorful ? (
        <span
          className="h-3.5 w-3.5 rounded-full shrink-0 ring-2 ring-info/25"
          style={{ backgroundColor: "#0C96EC" }}
        />
      ) : (
        <span className="h-3.5 w-3.5 rounded-full shrink-0 border border-border-strong bg-gradient-to-tr from-black via-black to-white" />
      )}
      {showLabel && <span>{isColorful ? "Colorful" : "Minimal"}</span>}
    </button>
  );
}
