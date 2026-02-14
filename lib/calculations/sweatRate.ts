import { z } from "zod";

export const sweatRateInputSchema = z.object({
  preWeightKg: z.number().min(20).max(400),
  postWeightKg: z.number().min(20).max(400),
  sessionDurationMin: z.number().min(10).max(480),
  fluidIntakeL: z.number().min(0).max(10),
  urineLossL: z.number().min(0).max(5).default(0),
});

export type SweatRateInput = z.infer<typeof sweatRateInputSchema>;

export function calculateSweatRate(input: SweatRateInput) {
  const data = sweatRateInputSchema.parse(input);
  const durationHours = data.sessionDurationMin / 60;
  const sweatLossL = data.preWeightKg - data.postWeightKg + data.fluidIntakeL + data.urineLossL;
  const sweatRateLPerHour = sweatLossL / durationHours;

  return {
    sweatLossL,
    sweatRateLPerHour,
    recommendedLowLPerHour: sweatRateLPerHour * 0.7,
    recommendedHighLPerHour: sweatRateLPerHour,
  };
}
