import { describe, expect, it } from "vitest";

import { bmrInputSchema, calculateBmr } from "@/lib/calculations/bmr";

describe("BMR calculation", () => {
  it("calculates normal case", () => {
    const result = calculateBmr({
      sex: "male",
      age: 30,
      heightCm: 180,
      weightKg: 80,
      bodyFatPct: 15,
    });

    expect(result.mifflinStJeor).toBeCloseTo(1780, 0);
    expect(result.katchMcArdle).toBeCloseTo(1838.8, 1);
  });

  it("supports minimum valid values", () => {
    const result = calculateBmr({ sex: "female", age: 14, heightCm: 120, weightKg: 30 });
    expect(result.mifflinStJeor).toBeCloseTo(819, 0);
    expect(result.katchMcArdle).toBeUndefined();
  });

  it("blocks invalid input", () => {
    const parsed = bmrInputSchema.safeParse({ sex: "male", age: 10, heightCm: 80, weightKg: 20 });
    expect(parsed.success).toBe(false);
  });
});
