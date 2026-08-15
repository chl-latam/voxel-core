import {
  BoxGeometry,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
} from "three";

import { colorForItem } from "./colors.js";
import type { PackedBox, Placement } from "./contracts.js";
import { toThreeDimensions, toThreePosition } from "./coordinates.js";

export interface PackingGroupOptions {
  showContainer?: boolean;
  containerColor?: string;
  itemColor?: (itemId: string) => string;
}

export function createPackingGroup(
  box: PackedBox,
  options: PackingGroupOptions = {},
): Group {
  const group = new Group();
  group.name = `voxel-box-${box.instance}`;
  group.userData = { boxId: box.box_id, boxInstance: box.instance };

  if (options.showContainer !== false) {
    group.add(createContainer(box, options.containerColor ?? "#e8542a"));
  }

  for (const placement of box.placements) {
    group.add(createItem(placement, options));
  }

  return group;
}

function createContainer(box: PackedBox, color: string): LineSegments {
  const size = toThreeDimensions(box.inner_dimensions);
  const geometry = new EdgesGeometry(new BoxGeometry(size.x, size.y, size.z));
  const container = new LineSegments(
    geometry,
    new LineBasicMaterial({ color, transparent: true, opacity: 0.5 }),
  );
  container.name = "voxel-container";
  container.position.set(size.x / 2, size.y / 2, size.z / 2);
  container.userData = { role: "container" };
  return container;
}

function createItem(placement: Placement, options: PackingGroupOptions): Mesh {
  const size = toThreeDimensions(placement.oriented_dimensions);
  const origin = toThreePosition(placement.position);
  const color =
    options.itemColor?.(placement.item_id) ??
    `#${colorForItem(placement.item_id).getHexString()}`;
  const item = new Mesh(
    new BoxGeometry(size.x, size.y, size.z),
    new MeshStandardMaterial({ color }),
  );
  item.name = `voxel-item-${placement.item_id}-${placement.instance}`;
  item.position.set(
    origin.x + size.x / 2,
    origin.y + size.y / 2,
    origin.z + size.z / 2,
  );
  item.userData = {
    role: "item",
    itemId: placement.item_id,
    instance: placement.instance,
    orientation: placement.orientation,
  };
  return item;
}
