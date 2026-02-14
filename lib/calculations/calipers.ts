import { z } from "zod";

export const calipersInputSchema = z.object({
  sex: z.enum(["male", "female"]),
  age: z.number().min(18).max(90),
  weightKg: z.number().min(30).max(350),
  site1Mm: z.number().min(1).max(80),
  site2Mm: z.number().min(1).max(80),
  site3Mm: z.number().min(1).max(80),
});

export type CalipersInput = z.infer<typeof calipersInputSchema>;

function bodyDensity(sex: CalipersInput["sex"], sum: number, age: number) {
  if (sex === "male") {
    return 1.10938 - 0.0008267 * sum + 0.0000016 * sum ** 2 - 0.0002574 * age;
  }

  return 1.0994921 - 0.0009929 * sum + 0.0000023 * sum ** 2 - 0.0001392 * age;
}

export function calculateBodyFatFromCalipers(input: CalipersInput) {
  const data = calipersInputSchema.parse(input);
  const sum = data.site1Mm + data.site2Mm + data.site3Mm;
  const density = bodyDensity(data.sex, sum, data.age);
  const bodyFatPct = 495 / density - 450;
  const fatMassKg = data.weightKg * (bodyFatPct / 100);
  const leanMassKg = data.weightKg - fatMassKg;

  return { bodyFatPct, fatMassKg, leanMassKg, sum };
}
