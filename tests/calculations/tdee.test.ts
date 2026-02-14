import { describe, expect, it } from "vitest";

import { calculateTdee, tdeeInputSchema } from "@/lib/calculations/tdee";

describe("TDEE calculation", () => {
  it("calculates normal case", () => {
    expect(calculateTdee({ bmr: 1700, activity: "moderate" })).toBeCloseTo(2635);
  });

  it("supports edge minimum valid value", () => {
    expect(calculateTdee({ bmr: 500, activity: "sedentary" })).toBeCloseTo(600);
  });

  it("blocks invalid input", () => {
    const parsed = tdeeInputSchema.safeParse({ bmr: 100, activity: "sedentary" });
    expect(parsed.success).toBe(false);
  });
});
