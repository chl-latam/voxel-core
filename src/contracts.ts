export type LengthUnit = "mm" | "cm" | "m" | "in";
export type WeightUnit = "g" | "kg" | "oz" | "lb";
export type Orientation = "xyz" | "xzy" | "yxz" | "yzx" | "zxy" | "zyx";
export type UnpackedReason =
  "no_box_fits" | "box_limit_reached" | "weight_limit_exceeded";

export interface Dimensions {
  x: number;
  y: number;
  z: number;
}

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Placement {
  item_id: string;
  instance: number;
  position: Position;
  orientation: Orientation;
  oriented_dimensions: Dimensions;
}

export interface PackedBox {
  box_id: string;
  box_label: string | null;
  inner_dimensions: Dimensions;
  max_weight: number | null;
  instance: number;
  placements: Placement[];
  used_weight: number | null;
  used_volume: number;
  volume_utilization: number;
}

export interface UnpackedItem {
  item_id: string;
  quantity: number;
  reason: UnpackedReason;
}

export interface PackingResult {
  schema_version: "1.0";
  packing_id: string;
  length_unit: LengthUnit;
  weight_unit: WeightUnit;
  boxes: PackedBox[];
  unpacked_items: UnpackedItem[];
}
