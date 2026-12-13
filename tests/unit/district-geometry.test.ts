import { describe, expect, it } from "vitest";
import {
  districtLayouts,
  districtWorld,
  silhouettePoints,
} from "@/components/content/districtGeometry";

describe("district silhouettes", () => {
  it("keeps a closed outline for every district", () => {
    for (const layout of Object.values(districtLayouts)) {
      const points = silhouettePoints(layout.path);
      expect(points.length).toBeGreaterThanOrEqual(3);
      for (const [x, y] of points) {
        expect(Number.isFinite(x)).toBe(true);
        expect(Number.isFinite(y)).toBe(true);
      }
    }
  });

  it("places core at the origin and systems above it", () => {
    const core = districtLayouts.core;
    const systems = districtLayouts.systems;
    if (!core || !systems) throw new Error("missing district");
    expect(districtWorld(core.x, core.y)).toEqual([0, 0, 0]);
    const systemsPoint = districtWorld(systems.x, systems.y);
    expect(systemsPoint[1]).toBeGreaterThan(0);
  });

  it("reads the systems rectangle as four corners", () => {
    const systems = districtLayouts.systems;
    if (!systems) throw new Error("missing district");
    expect(silhouettePoints(systems.path)).toEqual([
      [-48, -28],
      [48, -28],
      [48, 28],
      [-48, 28],
    ]);
  });
});
