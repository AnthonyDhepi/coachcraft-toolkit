import { describe, expect, it } from "vitest";

import {
  calculateGoalTimeline,
  calculateTargetWeightFromBodyFat,
  goalTimelineInputSchema,
  targetBodyFatInputSchema,
} from "@/lib/calculations/goalWeight";

describe("Goal weight", () => {
  it("calculates body-fat mode", () => {
    const result = calculateTargetWeightFromBodyFat({
      currentWeightKg: 80,
      currentBodyFatPct: 20,
      targetBodyFatPct: 12,
    });

    expect(result.leanMassKg).toBeCloseTo(64);
    expect(result.targetWeightKg).toBeCloseTo(72.73, 2);
  });

  it("calculates timeline edge case", () => {
    const result = calculateGoalTimeline({
      currentWeightKg: 80,
      targetWeightKg: 79,
      weeklyRateKg: 0.05,
    });

    expect(result.weeks).toBeCloseTo(20);
  });

  it("blocks invalid input", () => {
    const invalidBodyFat = targetBodyFatInputSchema.safeParse({
      currentWeightKg: 20,
      currentBodyFatPct: 2,
      targetBodyFatPct: 1,
    });
    expect(invalidBodyFat.success).toBe(false);

    const invalidTimeline = goalTimelineInputSchema.safeParse({
      currentWeightKg: 20,
      targetWeightKg: 30,
      weeklyRateKg: 0,
    });
    expect(invalidTimeline.success).toBe(false);
  });
});
