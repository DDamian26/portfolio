/** Plane geometry for the map of where we film. The drawing and the browser's answer share it. */
export type Pt = readonly [x: number, y: number];

/** The point of a closed outline nearest to (x, y), how far it is, and whether (x, y) lies inside. */
export function toOutline(ring: readonly Pt[], x: number, y: number): { x: number; y: number; d: number; inside: boolean } {
  let inside = false;
  let best = Infinity;
  let nx = x;
  let ny = y;
  let [ax, ay] = ring[ring.length - 1]!;
  for (const [bx, by] of ring) {
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    const d = (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2;
    if (d < best) {
      best = d;
      nx = ax + t * dx;
      ny = ay + t * dy;
    }
    ax = bx;
    ay = by;
  }
  return { x: nx, y: ny, d: Math.sqrt(best), inside };
}
