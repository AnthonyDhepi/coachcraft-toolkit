import { describe, expect, it } from "vitest";

import { calculateHeartRateZones, heartRateInputSchema } from "@/lib/calculations/heartRate";

describe("Heart rate zones", () => {
  it("calculates normal case", () => {
    const result = calculateHeartRateZones({ age: 30, restingHr: 60 });
    expect(result.maxHr).toBe(190);
    expect(result.zones[0].min).toBeCloseTo(125);
    expect(result.zones[4].max).toBeCloseTo(190);
  });

  it("supports minimum valid values", () => {
    const result = calculateHeartRateZones({ age: 12, restingHr: 30 });
    expect(result.maxHr).toBe(208);
  });

  it("blocks invalid input", () => {
    const parsed = heartRateInputSchema.safeParse({ age: 5, restingHr: 20 });
    expect(parsed.success).toBe(false);
  });
});
