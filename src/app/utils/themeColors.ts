// Accessible dark-text equivalents for accent colors on light Pearl Aurora surfaces
export const DAY_ACCENT_TEXT: Record<string, string> = {
  "#00F5FF": "#5136BD",
  "#8B5CF6": "#5136BD",
  "#3B82F6": "#1D4ED8",
  "#10B981": "#047857",
  "#F59E0B": "#B45309",
  "#FF6B6B": "#B91C1C",
  "#EC4899": "#9D174D",
  "#FF0000": "#B91C1C",
};

export function dayTextColor(color: string, isDay: boolean): string {
  return isDay ? DAY_ACCENT_TEXT[color] ?? color : color;
}
