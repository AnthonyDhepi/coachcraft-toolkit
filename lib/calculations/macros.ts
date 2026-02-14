import { z } from "zod";

export const macroInputSchema = z
  .object({
    calories: z.number().min(800).max(10000),
    bodyWeightKg: z.number().min(30).max(350),
    proteinPerKg: z.number().min(0.8).max(4),
    fatMode: z.enum(["percent", "perKg"]),
    fatPercent: z.number().min(10).max(60).optional(),
    fatPerKg: z.number().min(0.2).max(2).optional(),
  })
  .superRefine((value, context) => {
    if (value.fatMode === "percent" && value.fatPercent === undefined) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Fat % is required when fat mode is percent.",
        path: ["fatPercent"],
      });
    }

    if (value.fatMode === "perKg" && value.fatPerKg === undefined) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Fat g/kg is required when fat mode is per kg.",
        path: ["fatPerKg"],
      });
    }
  });

export type MacroInput = z.infer<typeof macroInputSchema>;

export type MacroResult = {
  proteinGrams: number;
  fatGrams: number;
  carbsGrams: number;
  proteinCalories: number;
  fatCalories: number;
  carbCalories: number;
};

export function calculateMacros(input: MacroInput): MacroResult {
  const data = macroInputSchema.parse(input);

  const proteinGrams = data.bodyWeightKg * data.proteinPerKg;
  const fatGrams =
    data.fatMode === "percent"
      ? (data.calories * (data.fatPercent ?? 0)) / 100 / 9
      : data.bodyWeightKg * (data.fatPerKg ?? 0);

  const proteinCalories = proteinGrams * 4;
  const fatCalories = fatGrams * 9;
  const carbCalories = data.calories - proteinCalories - fatCalories;

  if (carbCalories < 0) {
    throw new Error("Macro setup leaves negative calories for carbohydrates.");
  }

  return {
    proteinGrams,
    fatGrams,
    carbsGrams: carbCalories / 4,
    proteinCalories,
    fatCalories,
    carbCalories,
  };
}
