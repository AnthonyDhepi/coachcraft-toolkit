import { describe, expect, it } from "vitest";

import { calculateBodyFatFromCalipers, calipersInputSchema } from "@/lib/calculations/calipers";

describe("Calipers body fat", () => {
  it("calculates normal case", () => {
    const result = calculateBodyFatFromCalipers({
      sex: "male",
      age: 30,
      weightKg: 80,
      site1Mm: 12,
      site2Mm: 20,
      site3Mm: 18,
    });

    expect(result.bodyFatPct).toBeCloseTo(15.08, 2);
    expect(result.leanMassKg).toBeGreaterThan(0);
  });

  it("supports minimum valid values", () => {
    const result = calculateBodyFatFromCalipers({
      sex: "female",
      age: 18,
      weightKg: 30,
      site1Mm: 1,
      site2Mm: 1,
      site3Mm: 1,
    });
    expect(result.bodyFatPct).toBeGreaterThan(0);
  });

  it("blocks invalid input", () => {
    const parsed = calipersInputSchema.safeParse({
      sex: "male",
      age: 10,
      weightKg: 20,
      site1Mm: 0,
      site2Mm: 0,
      site3Mm: 0,
    });
    expect(parsed.success).toBe(false);
  });
});
