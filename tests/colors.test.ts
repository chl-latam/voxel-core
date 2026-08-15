import { describe, expect, it } from "vitest";

import { colorForItem } from "../src/index.js";

describe("item colors", () => {
  it("returns the same color for the same item ID", () => {
    expect(colorForItem("SKU-123").getHex()).toBe(
      colorForItem("SKU-123").getHex(),
    );
  });

  it("rejects an empty palette", () => {
    expect(() => colorForItem("SKU-123", [])).toThrow(
      "palette cannot be empty",
    );
  });
});
