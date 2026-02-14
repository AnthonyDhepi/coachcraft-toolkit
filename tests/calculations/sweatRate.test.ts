import { describe, expect, it } from "vitest";

import { calculateSweatRate, sweatRateInputSchema } from "@/lib/calculations/sweatRate";

describe("Sweat rate", () => {
  it("calculates normal case", () => {
    const result = calculateSweatRate({
      preWeightKg: 80,
      postWeightKg: 79,
      sessionDurationMin: 60,
      fluidIntakeL: 0.5,
      urineLossL: 0,
    });

    expect(result.sweatLossL).toBeCloseTo(1.5);
    expect(result.sweatRateLPerHour).toBeCloseTo(1.5);
  });

  it("supports minimum valid values", () => {
    const result = calculateSweatRate({
      preWeightKg: 20,
      postWeightKg: 20,
      sessionDurationMin: 10,
      fluidIntakeL: 0,
      urineLossL: 0,
    });

    expect(result.sweatRateLPerHour).toBeCloseTo(0);
  });

  it("blocks invalid input", () => {
    const parsed = sweatRateInputSchema.safeParse({
      preWeightKg: 10,
      postWeightKg: 10,
      sessionDurationMin: 5,
      fluidIntakeL: -1,
      urineLossL: -1,
    });
    expect(parsed.success).toBe(false);
  });
});
