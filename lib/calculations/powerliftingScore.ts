import { z } from "zod";

const DOTS_COEFFICIENTS = {
  male: [-307.75076, 24.0900756, -0.1918759221, 0.0007391293, -0.000001093] as const,
  female: [-57.96288, 13.6175032, -0.1126655495, 0.0005158568, -0.0000010706] as const,
};

export const powerliftingInputSchema = z.object({
  sex: z.enum(["male", "female"]),
  bodyWeightKg: z.number().min(40).max(250),
  totalKg: z.number().min(20).max(2000),
});

export type PowerliftingInput = z.infer<typeof powerliftingInputSchema>;

function dotsDenominator(sex: PowerliftingInput["sex"], bodyWeightKg: number) {
  const [a, b, c, d, e] = DOTS_COEFFICIENTS[sex];
  return a + b * bodyWeightKg + c * bodyWeightKg ** 2 + d * bodyWeightKg ** 3 + e * bodyWeightKg ** 4;
}

export function calculateDotsScore(input: PowerliftingInput) {
  const data = powerliftingInputSchema.parse(input);
  const denominator = dotsDenominator(data.sex, data.bodyWeightKg);
  return (500 / denominator) * data.totalKg;
}
