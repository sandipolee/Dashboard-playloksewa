/**
 * Dynamic Green -> Amber -> Red spectrum interpolation matching DESIGN.md section 2.2.
 */

type RGB = [number, number, number];

const LIGHT_STOPS: { red: RGB; amber: RGB; green: RGB } = {
  red: [220, 38, 38],
  amber: [217, 119, 6],
  green: [22, 163, 74],
};

const DARK_STOPS: { red: RGB; amber: RGB; green: RGB } = {
  red: [239, 68, 68],
  amber: [245, 158, 11],
  green: [34, 197, 94],
};

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

/**
 * Interpolates a ratio in [0, 1] across Red (0%) -> Amber (50%) -> Green (100%).
 */
export function getSpectrumColor(
  ratio: number,
  isDark: boolean
): { color: string; bg: string } {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
  const stops = isDark ? DARK_STOPS : LIGHT_STOPS;
  const alpha = isDark ? 0.16 : 0.12;

  const rgb: RGB =
    clamped <= 0.5
      ? lerpRgb(stops.red, stops.amber, clamped / 0.5)
      : lerpRgb(stops.amber, stops.green, (clamped - 0.5) / 0.5);

  return {
    color: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
    bg: `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`,
  };
}

/**
 * Explicit Answer Review semantic tokens matching DESIGN.md section 2.2.
 */
export function getReviewSemanticColors(isDark: boolean) {
  return {
    correctSolid: isDark ? "#22C55E" : "#16A34A",
    correctText: isDark ? "#4ADE80" : "#15803D",
    correctSoftFill: isDark
      ? "rgba(34, 197, 94, 0.16)"
      : "rgba(22, 163, 74, 0.11)",
    wrongSolid: isDark ? "#EF4444" : "#DC2626",
    wrongText: isDark ? "#F87171" : "#B91C1C",
    wrongSoftFill: isDark
      ? "rgba(239, 68, 68, 0.16)"
      : "rgba(220, 38, 38, 0.10)",
  };
}
