import { z } from "zod";

export const bmrInputSchema = z.object({
  sex: z.enum(["male", "female"]),
  age: z.number().min(14).max(100),
  heightCm: z.number().min(120).max(250),
  weightKg: z.number().min(30).max(350),
  bodyFatPct: z.number().min(2).max(70).optional(),
});

export type BmrInput = z.infer<typeof bmrInputSchema>;

export type BmrResult = {
  mifflinStJeor: number;
  katchMcArdle?: number;
};

export function calculateBmr(input: BmrInput): BmrResult {
  const data = bmrInputSchema.parse(input);

  const mifflinStJeor =
    10 * data.weightKg + 6.25 * data.heightCm - 5 * data.age + (data.sex === "male" ? 5 : -161);

  const katchMcArdle =
    data.bodyFatPct !== undefined
      ? 370 + 21.6 * (data.weightKg * (1 - data.bodyFatPct / 100))
      : undefined;

  return { mifflinStJeor, katchMcArdle };
}
