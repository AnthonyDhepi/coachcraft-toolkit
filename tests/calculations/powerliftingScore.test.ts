import { describe, expect, it } from "vitest";

import { calculateDotsScore, powerliftingInputSchema } from "@/lib/calculations/powerliftingScore";

describe("Powerlifting score", () => {
  it("calculates normal case", () => {
    const score = calculateDotsScore({ sex: "male", bodyWeightKg: 93, totalKg: 700 });
    expect(score).toBeCloseTo(445.38, 1);
  });

  it("supports minimum valid values", () => {
    const score = calculateDotsScore({ sex: "female", bodyWeightKg: 40, totalKg: 20 });
    expect(score).toBeGreaterThan(0);
  });

  it("blocks invalid input", () => {
    const parsed = powerliftingInputSchema.safeParse({ sex: "male", bodyWeightKg: 10, totalKg: 10 });
    expect(parsed.success).toBe(false);
  });
});
