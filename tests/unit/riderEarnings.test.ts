import { describe, expect, it } from "vitest";
import { calculateRiderEarningsPaise } from "../../src/modules/deliveries/riderEarnings";

describe("calculateRiderEarningsPaise", () => {
  it("credits five percent of the item subtotal, rounded to the nearest paise", () => {
    expect(calculateRiderEarningsPaise(10_000)).toBe(500);
    expect(calculateRiderEarningsPaise(101)).toBe(5);
    expect(calculateRiderEarningsPaise(0)).toBe(0);
  });
});
