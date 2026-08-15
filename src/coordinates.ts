import { Vector3 } from "three";

import type { Dimensions, Position } from "./contracts.js";

/** Map Voxel (X width, Y depth, Z up) into Three.js (X, Y up, Z). */
export function toThreePosition(position: Position): Vector3 {
  return new Vector3(position.x, position.z, position.y);
}

/** Map oriented Voxel dimensions into Three.js BoxGeometry dimensions. */
export function toThreeDimensions(dimensions: Dimensions): Vector3 {
  return new Vector3(dimensions.x, dimensions.z, dimensions.y);
}
