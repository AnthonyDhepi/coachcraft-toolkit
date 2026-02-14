"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateBodyFatFromCalipers, calipersInputSchema } from "@/lib/calculations/calipers";
import { getWeightUnit, kgToLb, lbToKg } from "@/lib/units";

const defaults = {
  sex: "male" as "male" | "female",
  age: "30",
  weight: "80",
  site1: "12",
  site2: "18",
  site3: "20",
};

const SITE_LABELS = {
  male: ["Chest", "Abdomen", "Thigh"],
  female: ["Triceps", "Suprailiac", "Thigh"],
} as const;

export default function CalipersToolPage() {
  const { units } = useUnits();
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateBodyFatFromCalipers> | null>(null);

  const labels = SITE_LABELS[form.sex];
  const weightUnit = getWeightUnit(units);

  const calculate = () => {
    const payload = {
      sex: form.sex,
      age: Number(form.age),
      weightKg: units === "metric" ? Number(form.weight) : lbToKg(Number(form.weight)),
      site1Mm: Number(form.site1),
      site2Mm: Number(form.site2),
      site3Mm: Number(form.site3),
    };

    const validated = calipersInputSchema.safeParse(payload);

    if (!validated.success) {
      const nextErrors: Record<string, string> = {};
      validated.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0] ?? "form")] = issue.message;
      });
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(calculateBodyFatFromCalipers(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  const convertMass = (kg: number) => (units === "metric" ? kg : kgToLb(kg));

  const copyText = useMemo(() => {
    if (!result) {
      return "";
    }

    return `Calipers estimate: Body fat ${result.bodyFatPct.toFixed(1)}%, Lean mass ${convertMass(
      result.leanMassKg,
    ).toFixed(1)} ${weightUnit}`;
  }, [result, weightUnit]);

  return (
    <>
      <ToolVisitTracker slug="calipers" />
      <ToolShell
        title="Body Fat from Calipers"
        intro="Estimate body fat with Jackson-Pollock 3-site skinfold equations."
        form={
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="sex" className="text-sm font-medium">
                Sex
              </label>
              <Select
                value={form.sex}
                onValueChange={(value) => setForm((prev) => ({ ...prev, sex: value as "male" | "female" }))}
              >
                <SelectTrigger id="sex">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <NumberInput
              id="age"
              label="Age"
              value={form.age}
              onChange={(value) => setForm((prev) => ({ ...prev, age: value }))}
              min={18}
              max={90}
              step={1}
              unit="years"
              error={errors.age}
            />

            <NumberInput
              id="weight"
              label="Body Weight"
              value={form.weight}
              onChange={(value) => setForm((prev) => ({ ...prev, weight: value }))}
              min={units === "metric" ? 30 : 66}
              max={units === "metric" ? 350 : 770}
              step={0.1}
              unit={weightUnit}
              error={errors.weightKg}
            />

            <NumberInput
              id="site1"
              label={`${labels[0]} Skinfold`}
              value={form.site1}
              onChange={(value) => setForm((prev) => ({ ...prev, site1: value }))}
              min={1}
              max={80}
              step={1}
              unit="mm"
              error={errors.site1Mm}
            />
            <NumberInput
              id="site2"
              label={`${labels[1]} Skinfold`}
              value={form.site2}
              onChange={(value) => setForm((prev) => ({ ...prev, site2: value }))}
              min={1}
              max={80}
              step={1}
              unit="mm"
              error={errors.site2Mm}
            />
            <NumberInput
              id="site3"
              label={`${labels[2]} Skinfold`}
              value={form.site3}
              onChange={(value) => setForm((prev) => ({ ...prev, site3: value }))}
              min={1}
              max={80}
              step={1}
              unit="mm"
              error={errors.site3Mm}
            />
            <Button type="button" onClick={calculate} className="w-full">
              Estimate Body Fat
            </Button>
          </div>
        }
        results={
          result ? (
            <div>
              <ResultItem label="Body Fat" value={result.bodyFatPct} unit="%" decimals={1} />
              <ResultItem label="Lean Mass" value={convertMass(result.leanMassKg)} unit={weightUnit} decimals={1} />
              <ResultItem label="Fat Mass" value={convertMass(result.fatMassKg)} unit={weightUnit} decimals={1} />
              <p className="pt-2 text-sm text-muted-foreground">
                Skinfold sum: {result.sum.toFixed(1)} mm ({labels.join(" + ")}).
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Enter 3-site skinfold values and calculate.</p>
          )
        }
        assumptions={[
          "Jackson-Pollock 3-site equations estimate body density and convert with the Siri equation.",
          "Skinfold measurement error can materially change the estimate.",
          "Best used for trend tracking with consistent method and tester.",
        ]}
        references={[
          { label: "Jackson AS, Pollock ML. British Journal of Nutrition (1978/1980)" },
          { label: "Siri WE. Body composition equation" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
