import { describe, expect, it } from "vitest";

import { calculateOneRepMax, oneRepMaxInputSchema } from "@/lib/calculations/oneRepMax";

describe("One rep max", () => {
  it("calculates normal case", () => {
    const result = calculateOneRepMax({ liftedWeight: 100, reps: 5 });
    expect(result.epley).toBeCloseTo(116.67, 2);
    expect(result.brzycki).toBeCloseTo(112.5, 2);
    expect(result.trainingTable).toHaveLength(11);
  });

  it("supports minimum valid values", () => {
    const result = calculateOneRepMax({ liftedWeight: 1, reps: 1 });
    expect(result.epley).toBeGreaterThan(1);
  });

  it("blocks invalid input", () => {
    const parsed = oneRepMaxInputSchema.safeParse({ liftedWeight: 0, reps: 0 });
    expect(parsed.success).toBe(false);
  });
});
