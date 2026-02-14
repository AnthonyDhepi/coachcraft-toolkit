"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateBmr, bmrInputSchema } from "@/lib/calculations/bmr";
import { getHeightUnit, getWeightUnit, inToCm, lbToKg } from "@/lib/units";

type Sex = "male" | "female";

const defaults = {
  sex: "male" as Sex,
  age: "30",
  height: "175",
  weight: "75",
  bodyFatPct: "",
};

export default function BmrToolPage() {
  const { units } = useUnits();
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateBmr> | null>(null);

  const labels = useMemo(
    () => ({ height: getHeightUnit(units), weight: getWeightUnit(units) }),
    [units],
  );

  const parseNumber = (value: string) => (value === "" ? undefined : Number(value));

  const calculate = () => {
    const heightBase = Number(form.height);
    const weightBase = Number(form.weight);

    const payload = {
      sex: form.sex,
      age: Number(form.age),
      heightCm: units === "metric" ? heightBase : inToCm(heightBase),
      weightKg: units === "metric" ? weightBase : lbToKg(weightBase),
      bodyFatPct: parseNumber(form.bodyFatPct),
    };

    const validated = bmrInputSchema.safeParse(payload);

    if (!validated.success) {
      const nextErrors: Record<string, string> = {};
      validated.error.issues.forEach((issue) => {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      });
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(calculateBmr(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  const copyText = result
    ? `BMR (Mifflin-St Jeor): ${result.mifflinStJeor.toFixed(0)} kcal/day${
        result.katchMcArdle ? ` | Katch-McArdle: ${result.katchMcArdle.toFixed(0)} kcal/day` : ""
      }`
    : "";

  return (
    <>
      <ToolVisitTracker slug="bmr" />
      <ToolShell
        title="BMR Calculator"
        intro="Estimate resting calorie needs using Mifflin-St Jeor, plus Katch-McArdle when body fat is known."
        form={
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="sex" className="text-sm font-medium">
                Sex
              </label>
              <Select value={form.sex} onValueChange={(value) => setForm((prev) => ({ ...prev, sex: value as Sex }))}>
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
              min={14}
              max={100}
              step={1}
              unit="years"
              error={errors.age}
            />
            <NumberInput
              id="height"
              label="Height"
              value={form.height}
              onChange={(value) => setForm((prev) => ({ ...prev, height: value }))}
              min={units === "metric" ? 120 : 48}
              max={units === "metric" ? 250 : 98}
              step={0.1}
              unit={labels.height}
              error={errors.heightCm}
            />
            <NumberInput
              id="weight"
              label="Weight"
              value={form.weight}
              onChange={(value) => setForm((prev) => ({ ...prev, weight: value }))}
              min={units === "metric" ? 30 : 66}
              max={units === "metric" ? 350 : 770}
              step={0.1}
              unit={labels.weight}
              error={errors.weightKg}
            />
            <NumberInput
              id="bodyFat"
              label="Body Fat % (optional)"
              value={form.bodyFatPct}
              onChange={(value) => setForm((prev) => ({ ...prev, bodyFatPct: value }))}
              min={2}
              max={70}
              step={0.1}
              unit="%"
              error={errors.bodyFatPct}
            />

            <Button type="button" onClick={calculate} className="w-full">
              Calculate BMR
            </Button>
          </div>
        }
        results={
          result ? (
            <div>
              <ResultItem label="Mifflin-St Jeor" value={result.mifflinStJeor} unit="kcal/day" decimals={0} />
              {result.katchMcArdle ? (
                <ResultItem label="Katch-McArdle" value={result.katchMcArdle} unit="kcal/day" decimals={0} />
              ) : (
                <p className="pt-2 text-sm text-muted-foreground">
                  Add body fat % to see Katch-McArdle estimate.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Enter inputs and run calculation.</p>
          )
        }
        assumptions={[
          "Population-level equations; individual metabolism can vary.",
          "Katch-McArdle assumes body-fat estimate is reasonably accurate.",
          "Use results as a starting point and adjust from real-world progress.",
        ]}
        references={[
          { label: "Mifflin MD et al., Am J Clin Nutr (1990)" },
          { label: "Katch & McArdle, Exercise Physiology" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
