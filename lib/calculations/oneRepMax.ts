import { z } from "zod";

export const oneRepMaxInputSchema = z.object({
  liftedWeight: z.number().min(1).max(1000),
  reps: z.number().int().min(1).max(20),
});

export type OneRepMaxInput = z.infer<typeof oneRepMaxInputSchema>;

export type OneRepMaxResult = {
  epley: number;
  brzycki: number;
  trainingTable: Array<{ percent: number; weight: number }>;
};

const PERCENTAGES = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50];

export function calculateOneRepMax(input: OneRepMaxInput): OneRepMaxResult {
  const data = oneRepMaxInputSchema.parse(input);

  const epley = data.liftedWeight * (1 + data.reps / 30);
  const brzycki = data.liftedWeight * (36 / (37 - data.reps));
  const midpoint = (epley + brzycki) / 2;

  const trainingTable = PERCENTAGES.map((percent) => ({
    percent,
    weight: (midpoint * percent) / 100,
  }));

  return { epley, brzycki, trainingTable };
}
