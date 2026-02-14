"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateMacros, macroInputSchema } from "@/lib/calculations/macros";
import { getWeightUnit, lbToKg } from "@/lib/units";

const GOAL_PRESETS = {
  maintenance: { proteinPerKg: 1.8, fatPercent: 25 },
  cut: { proteinPerKg: 2.2, fatPercent: 25 },
  bulk: { proteinPerKg: 1.8, fatPercent: 22 },
} as const;

type GoalPreset = keyof typeof GOAL_PRESETS;

type FatMode = "percent" | "perKg";

const defaults = {
  calories: "2400",
  bodyWeight: "75",
  proteinTarget: "1.8",
  fatTarget: "25",
  fatMode: "percent" as FatMode,
  goal: "maintenance" as GoalPreset,
};

export default function MacroToolPage() {
  const { units } = useUnits();
  const weightUnit = getWeightUnit(units);

  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateMacros> | null>(null);

  const proteinUnitLabel = units === "metric" ? "g/kg" : "g/lb";
  const fatUnitLabel = form.fatMode === "percent" ? "% cal" : units === "metric" ? "g/kg" : "g/lb";

  const applyPreset = (nextPreset: GoalPreset) => {
    const preset = GOAL_PRESETS[nextPreset];
    const perDisplayedUnit = units === "metric" ? preset.proteinPerKg : preset.proteinPerKg / 2.2046226218;

    setForm((prev) => ({
      ...prev,
      goal: nextPreset,
      proteinTarget: perDisplayedUnit.toFixed(2),
      fatTarget: String(preset.fatPercent),
      fatMode: "percent",
    }));
  };

  const calculate = () => {
    const bodyWeightKg = units === "metric" ? Number(form.bodyWeight) : lbToKg(Number(form.bodyWeight));

    const proteinPerKg =
      units === "metric" ? Number(form.proteinTarget) : Number(form.proteinTarget) * 2.2046226218;

    const fatPerKg =
      form.fatMode === "perKg"
        ? units === "metric"
          ? Number(form.fatTarget)
          : Number(form.fatTarget) * 2.2046226218
        : undefined;

    const validated = macroInputSchema.safeParse({
      calories: Number(form.calories),
      bodyWeightKg,
      proteinPerKg,
      fatMode: form.fatMode,
      fatPercent: form.fatMode === "percent" ? Number(form.fatTarget) : undefined,
      fatPerKg,
    });

    if (!validated.success) {
      const nextErrors: Record<string, string> = {};
      validated.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0] ?? "form")] = issue.message;
      });
      setErrors(nextErrors);
      setResult(null);
      return;
    }

    try {
      setResult(calculateMacros(validated.data));
      setErrors({});
    } catch (error) {
      setResult(null);
      setErrors({ form: error instanceof Error ? error.message : "Invalid macro setup." });
    }
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  const copyText = useMemo(() => {
    if (!result) {
      return "";
    }

    return `Macros: Protein ${result.proteinGrams.toFixed(0)} g, Carbs ${result.carbsGrams.toFixed(0)} g, Fat ${result.fatGrams.toFixed(0)} g`;
  }, [result]);

  return (
    <>
      <ToolVisitTracker slug="macros" />
      <ToolShell
        title="Macro Calculator"
        intro="Set calories, protein, and fat targets, then allocate remaining calories to carbohydrates."
        form={
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="goal" className="text-sm font-medium">
                Goal preset
              </label>
              <Select value={form.goal} onValueChange={(value) => applyPreset(value as GoalPreset)}>
                <SelectTrigger id="goal">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="cut">Cut</SelectItem>
                  <SelectItem value="bulk">Bulk</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <NumberInput
              id="calories"
              label="Calories"
              value={form.calories}
              onChange={(value) => setForm((prev) => ({ ...prev, calories: value }))}
              min={800}
              max={10000}
              step={1}
              unit="kcal"
              error={errors.calories}
            />
            <NumberInput
              id="weight"
              label="Body Weight"
              value={form.bodyWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, bodyWeight: value }))}
              min={units === "metric" ? 30 : 66}
              max={units === "metric" ? 350 : 770}
              step={0.1}
              unit={weightUnit}
              error={errors.bodyWeightKg}
            />
            <NumberInput
              id="protein"
              label="Protein Target"
              value={form.proteinTarget}
              onChange={(value) => setForm((prev) => ({ ...prev, proteinTarget: value }))}
              min={0.5}
              max={4}
              step={0.1}
              unit={proteinUnitLabel}
              error={errors.proteinPerKg}
            />

            <div className="space-y-1.5">
              <label htmlFor="fatMode" className="text-sm font-medium">
                Fat input mode
              </label>
              <Select
                value={form.fatMode}
                onValueChange={(value) => setForm((prev) => ({ ...prev, fatMode: value as FatMode }))}
              >
                <SelectTrigger id="fatMode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percent">% of calories</SelectItem>
                  <SelectItem value="perKg">g per bodyweight unit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <NumberInput
              id="fatTarget"
              label={form.fatMode === "percent" ? "Fat % of Calories" : "Fat Target"}
              value={form.fatTarget}
              onChange={(value) => setForm((prev) => ({ ...prev, fatTarget: value }))}
              min={form.fatMode === "percent" ? 10 : 0.2}
              max={form.fatMode === "percent" ? 60 : 2}
              step={0.1}
              unit={fatUnitLabel}
              error={errors.fatPercent || errors.fatPerKg}
            />

            {errors.form ? <p className="text-sm text-red-600">{errors.form}</p> : null}
            <Button type="button" onClick={calculate} className="w-full">
              Calculate Macros
            </Button>
          </div>
        }
        results={
          result ? (
            <div>
              <ResultItem label="Protein" value={result.proteinGrams} unit="g" decimals={0} />
              <ResultItem label="Carbs" value={result.carbsGrams} unit="g" decimals={0} />
              <ResultItem label="Fat" value={result.fatGrams} unit="g" decimals={0} />
              <p className="pt-2 text-sm text-muted-foreground">
                Calories by macro: protein {result.proteinCalories.toFixed(0)}, carbs {result.carbCalories.toFixed(
                  0,
                )}, fat {result.fatCalories.toFixed(0)}.
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Set calories and macro constraints to generate targets.</p>
          )
        }
        assumptions={[
          "Protein and carbohydrate use 4 kcal/g, fat uses 9 kcal/g.",
          "Targets are planning estimates; food tracking and adherence still drive outcomes.",
          "Preset goals are practical defaults, not strict prescriptions.",
        ]}
        references={[
          { label: "ISSN position stands on body composition and protein intake" },
          { label: "Evidence-based nutrition coaching practice" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
