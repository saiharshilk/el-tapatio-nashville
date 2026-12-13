/** Geometry helpers for original blue-agave line art (shared by SVG components). */

export interface LeafOpts {
  cx: number;
  cy: number;
  count: number;
  length: number;
  /** Total fan angle in degrees, centred on straight up. */
  spread: number;
  width?: number;
  /** Varies lengths so the rosette looks organic. */
  jitter?: number;
}

/** Returns one closed path per sharp, slightly curved agave leaf, fanning upward. */
export function agaveLeaves({ cx, cy, count, length, spread, width = 0.11, jitter = 0.22 }: LeafOpts): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const deg = -90 - spread / 2 + spread * t;
    const centre = Math.abs(t - 0.5) * 2; // 0 middle → 1 edges
    const len = length * (1 - centre * 0.38) * (1 - jitter * (((i * 7919) % 13) / 13) * 0.6);
    const a = (deg * Math.PI) / 180;
    const w = length * width;
    const tipX = cx + Math.cos(a) * len;
    const tipY = cy + Math.sin(a) * len;
    // perpendicular for leaf width at base
    const px = Math.cos(a + Math.PI / 2) * w;
    const py = Math.sin(a + Math.PI / 2) * w;
    // leaves bend outward slightly toward the edges
    const bend = (t - 0.5) * len * 0.25;
    const mx = cx + Math.cos(a) * len * 0.55 + Math.cos(a + Math.PI / 2) * bend;
    const my = cy + Math.sin(a) * len * 0.55 + Math.sin(a + Math.PI / 2) * bend;
    out.push(
      `M${(cx - px).toFixed(1)},${(cy - py).toFixed(1)} Q${(mx - px * 0.6).toFixed(1)},${(my - py * 0.6).toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} Q${(mx + px * 0.6).toFixed(1)},${(my + py * 0.6).toFixed(1)} ${(cx + px).toFixed(1)},${(cy + py).toFixed(1)} Z`,
    );
  }
  return out;
}
