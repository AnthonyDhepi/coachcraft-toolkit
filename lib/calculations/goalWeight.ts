import { z } from "zod";

export const targetBodyFatInputSchema = z.object({
  currentWeightKg: z.number().min(30).max(350),
  currentBodyFatPct: z.number().min(3).max(70),
  targetBodyFatPct: z.number().min(3).max(50),
});

export const goalTimelineInputSchema = z.object({
  currentWeightKg: z.number().min(30).max(350),
  targetWeightKg: z.number().min(30).max(350),
  weeklyRateKg: z.number().min(0.05).max(3),
});

export type TargetBodyFatInput = z.infer<typeof targetBodyFatInputSchema>;
export type GoalTimelineInput = z.infer<typeof goalTimelineInputSchema>;

export function calculateTargetWeightFromBodyFat(input: TargetBodyFatInput) {
  const data = targetBodyFatInputSchema.parse(input);

  if (data.targetBodyFatPct >= data.currentBodyFatPct) {
    throw new Error("Target body fat should be lower than current body fat for this model.");
  }

  const leanMassKg = data.currentWeightKg * (1 - data.currentBodyFatPct / 100);
  const targetWeightKg = leanMassKg / (1 - data.targetBodyFatPct / 100);

  return { leanMassKg, targetWeightKg };
}

export function calculateGoalTimeline(input: GoalTimelineInput) {
  const data = goalTimelineInputSchema.parse(input);
  const deltaKg = data.targetWeightKg - data.currentWeightKg;
  const weeks = Math.abs(deltaKg) / data.weeklyRateKg;

  return {
    deltaKg,
    weeks,
    direction: deltaKg >= 0 ? "gain" : "loss",
  };
}
