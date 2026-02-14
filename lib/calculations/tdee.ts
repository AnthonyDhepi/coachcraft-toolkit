import { z } from "zod";

export const ACTIVITY_FACTORS = {
  sedentary: { label: "Sedentary", factor: 1.2 },
  light: { label: "Lightly active", factor: 1.375 },
  moderate: { label: "Moderately active", factor: 1.55 },
  high: { label: "Very active", factor: 1.725 },
  athlete: { label: "Athlete / very high", factor: 1.9 },
} as const;

export const tdeeInputSchema = z.object({
  bmr: z.number().min(500).max(5000),
  activity: z.enum(["sedentary", "light", "moderate", "high", "athlete"]),
});

export type TdeeInput = z.infer<typeof tdeeInputSchema>;

export function calculateTdee(input: TdeeInput) {
  const data = tdeeInputSchema.parse(input);
  return data.bmr * ACTIVITY_FACTORS[data.activity].factor;
}
