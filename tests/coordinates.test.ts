import { describe, expect, it } from "vitest";

import { toThreeDimensions, toThreePosition } from "../src/index.js";

describe("Voxel to Three.js coordinates", () => {
  it("maps Voxel Z to the vertical Three.js Y axis", () => {
    expect(toThreePosition({ x: 10, y: 20, z: 30 }).toArray()).toEqual([
      10, 30, 20,
    ]);
    expect(toThreeDimensions({ x: 4, y: 5, z: 6 }).toArray()).toEqual([
      4, 6, 5,
    ]);
  });
});
