import { Color } from "three";

const DEFAULT_PALETTE = [
  "#e8542a",
  "#2563eb",
  "#16a34a",
  "#9333ea",
  "#0891b2",
  "#d97706",
  "#db2777",
  "#4f46e5",
] as const;

export function colorForItem(
  itemId: string,
  palette: readonly string[] = DEFAULT_PALETTE,
): Color {
  if (palette.length === 0) {
    throw new Error("The item color palette cannot be empty");
  }

  let hash = 2166136261;
  for (const character of itemId) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }

  const color = palette[(hash >>> 0) % palette.length];
  return new Color(color);
}
