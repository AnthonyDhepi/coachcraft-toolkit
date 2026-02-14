import { describe, expect, it } from "vitest";

import { calculatePlateLoad, convertPace, paceInputSchema, plateInputSchema } from "@/lib/calculations/basicTools";

describe("Basic tools", () => {
  it("plate calculator normal case", () => {
    const result = calculatePlateLoad({
      targetWeight: 100,
      barWeight: 20,
      plates: [25, 20, 15, 10, 5, 2.5, 1.25],
    });

    expect(result.perSide).toBeCloseTo(40);
    expect(result.used[0]).toEqual({ plate: 25, count: 1 });
  });

  it("pace converter edge case", () => {
    const result = convertPace({ minutes: 0, seconds: 1, unit: "km" });
    expect(result.kmh).toBeGreaterThan(3000);
  });

  it("blocks invalid input", () => {
    const invalidPlates = plateInputSchema.safeParse({ targetWeight: 0, barWeight: 20, plates: [] });
    expect(invalidPlates.success).toBe(false);

    const invalidPace = paceInputSchema.safeParse({ minutes: -1, seconds: 61, unit: "km" });
    expect(invalidPace.success).toBe(false);
  });
});
