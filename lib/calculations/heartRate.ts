import { z } from "zod";

export const heartRateInputSchema = z.object({
  age: z.number().min(12).max(100),
  restingHr: z.number().min(30).max(120),
});

export type HeartRateInput = z.infer<typeof heartRateInputSchema>;

const ZONES = [
  { name: "Zone 1", low: 0.5, high: 0.6 },
  { name: "Zone 2", low: 0.6, high: 0.7 },
  { name: "Zone 3", low: 0.7, high: 0.8 },
  { name: "Zone 4", low: 0.8, high: 0.9 },
  { name: "Zone 5", low: 0.9, high: 1.0 },
] as const;

export function calculateHeartRateZones(input: HeartRateInput) {
  const data = heartRateInputSchema.parse(input);
  const maxHr = 220 - data.age;
  const hrr = maxHr - data.restingHr;

  return {
    maxHr,
    zones: ZONES.map((zone) => ({
      name: zone.name,
      min: data.restingHr + hrr * zone.low,
      max: data.restingHr + hrr * zone.high,
    })),
  };
}
