import { describe, expect, it } from "vitest";
import { adminProductQuerySchema, updateProductSchema } from "../../src/modules/catalog/catalog.validation";

describe("admin product validation", () => {
  it("supports searching and filtering available or unavailable products", () => {
    expect(adminProductQuerySchema.parse({ search: "  apples ", available: "false" })).toEqual({
      page: 1,
      limit: 20,
      search: "apples",
      available: "false",
    });
  });

  it("allows clearing optional product image and sale price while editing", () => {
    expect(updateProductSchema.safeParse({ imageUrl: null, originalPricePaise: null }).success).toBe(true);
  });
});
