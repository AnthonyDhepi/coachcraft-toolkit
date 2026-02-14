import { z } from "zod";

export const plateInputSchema = z.object({
  targetWeight: z.number().min(1).max(2000),
  barWeight: z.number().min(1).max(100),
  plates: z.array(z.number().positive()).min(1),
});

export type PlateInput = z.infer<typeof plateInputSchema>;

export function calculatePlateLoad(input: PlateInput) {
  const data = plateInputSchema.parse(input);
  const perSide = (data.targetWeight - data.barWeight) / 2;

  if (perSide < 0) {
    throw new Error("Target must be at least equal to bar weight.");
  }

  const sorted = [...data.plates].sort((a, b) => b - a);
  let remaining = perSide;
  const used: Array<{ plate: number; count: number }> = [];

  for (const plate of sorted) {
    const count = Math.floor(remaining / plate);
    if (count > 0) {
      used.push({ plate, count });
      remaining -= count * plate;
      remaining = Math.round(remaining * 1000) / 1000;
    }
  }

  return {
    perSide,
    used,
    remainder: remaining,
  };
}

export const paceInputSchema = z.object({
  minutes: z.number().min(0),
  seconds: z.number().min(0).max(59),
  unit: z.enum(["km", "mile"]),
});

export function convertPace(input: z.infer<typeof paceInputSchema>) {
  const data = paceInputSchema.parse(input);
  const totalMinutes = data.minutes + data.seconds / 60;
  const kmPerMile = 1.609344;

  const minPerKm = data.unit === "km" ? totalMinutes : totalMinutes / kmPerMile;
  const minPerMile = data.unit === "mile" ? totalMinutes : totalMinutes * kmPerMile;
  const kmh = 60 / minPerKm;
  const mph = 60 / minPerMile;

  return { minPerKm, minPerMile, kmh, mph };
}
