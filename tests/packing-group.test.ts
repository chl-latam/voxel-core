import { Box3, Mesh } from "three";
import { describe, expect, it } from "vitest";

import { createPackingGroup, type PackedBox } from "../src/index.js";

const packedBox: PackedBox = {
  box_id: "large",
  box_label: "Caja grande",
  inner_dimensions: { x: 60, y: 40, z: 40 },
  max_weight: 20,
  instance: 1,
  placements: [
    {
      item_id: "SKU-A",
      instance: 1,
      position: { x: 10, y: 5, z: 2 },
      orientation: "xyz",
      oriented_dimensions: { x: 6, y: 4, z: 8 },
    },
  ],
  used_weight: 2,
  used_volume: 192,
  volume_utilization: 0.002,
};

describe("packing group", () => {
  it("creates a container and centered item mesh without mutating the result", () => {
    const original = structuredClone(packedBox);
    const group = createPackingGroup(packedBox);
    const item = group.getObjectByName("voxel-item-SKU-A-1");

    expect(group.children).toHaveLength(2);
    expect(item).toBeInstanceOf(Mesh);
    expect(item?.position.toArray()).toEqual([13, 6, 7]);
    expect(packedBox).toEqual(original);
  });

  it("keeps every rendered object inside the visual container", () => {
    const group = createPackingGroup(packedBox);
    const item = group.getObjectByName("voxel-item-SKU-A-1");
    if (item === undefined) {
      throw new Error("Expected the item mesh to exist");
    }
    const bounds = new Box3().setFromObject(item);

    expect(bounds.min.toArray()).toEqual([10, 2, 5]);
    expect(bounds.max.toArray()).toEqual([16, 10, 9]);
  });
});
