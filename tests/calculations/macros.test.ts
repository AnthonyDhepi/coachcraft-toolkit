import { describe, expect, it } from "vitest";

import { calculateMacros, macroInputSchema } from "@/lib/calculations/macros";

describe("Macro calculation", () => {
  it("calculates normal case", () => {
    const result = calculateMacros({
      calories: 2500,
      bodyWeightKg: 80,
      proteinPerKg: 2,
      fatMode: "percent",
      fatPercent: 25,
    });

    expect(result.proteinGrams).toBeCloseTo(160);
    expect(result.fatGrams).toBeCloseTo(69.44, 2);
    expect(result.carbsGrams).toBeCloseTo(308.75, 2);
  });

  it("supports minimum valid values", () => {
    const result = calculateMacros({
      calories: 800,
      bodyWeightKg: 30,
      proteinPerKg: 0.8,
      fatMode: "perKg",
      fatPerKg: 0.2,
    });

    expect(result.proteinGrams).toBeCloseTo(24);
    expect(result.fatGrams).toBeCloseTo(6);
    expect(result.carbsGrams).toBeGreaterThan(0);
  });

  it("blocks invalid input", () => {
    const parsed = macroInputSchema.safeParse({
      calories: 700,
      bodyWeightKg: 20,
      proteinPerKg: 0.2,
      fatMode: "percent",
      fatPercent: 5,
    });
    expect(parsed.success).toBe(false);
  });
});
