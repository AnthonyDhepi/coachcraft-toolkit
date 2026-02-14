"use client";

import { useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateDotsScore, powerliftingInputSchema } from "@/lib/calculations/powerliftingScore";
import { getWeightUnit, lbToKg } from "@/lib/units";

const defaults = {
  sex: "male" as "male" | "female",
  bodyWeight: "93",
  total: "700",
};

export default function PowerliftingScorePage() {
  const { units } = useUnits();
  const weightUnit = getWeightUnit(units);

  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);

  const calculate = () => {
    const payload = {
      sex: form.sex,
      bodyWeightKg: units === "metric" ? Number(form.bodyWeight) : lbToKg(Number(form.bodyWeight)),
      totalKg: units === "metric" ? Number(form.total) : lbToKg(Number(form.total)),
    };

    const validated = powerliftingInputSchema.safeParse(payload);
    if (!validated.success) {
      const nextErrors: Record<string, string> = {};
      validated.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0] ?? "form")] = issue.message;
      });
      setErrors(nextErrors);
      setScore(null);
      return;
    }

    setErrors({});
    setScore(calculateDotsScore(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setScore(null);
  };

  return (
    <>
      <ToolVisitTracker slug="powerlifting-score" />
      <ToolShell
        title="Powerlifting Score (DOTS)"
        intro="Calculate DOTS score from bodyweight, total, and sex to compare performance across classes."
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
              id="bodyweight"
              label="Bodyweight"
              value={form.bodyWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, bodyWeight: value }))}
              min={units === "metric" ? 40 : 88}
              max={units === "metric" ? 250 : 551}
              step={0.1}
              unit={weightUnit}
              error={errors.bodyWeightKg}
            />
            <NumberInput
              id="total"
              label="Powerlifting Total"
              value={form.total}
              onChange={(value) => setForm((prev) => ({ ...prev, total: value }))}
              min={units === "metric" ? 20 : 44}
              max={units === "metric" ? 2000 : 4409}
              step={0.5}
              unit={weightUnit}
              error={errors.totalKg}
            />
            <Button type="button" onClick={calculate} className="w-full">
              Calculate DOTS Score
            </Button>
          </div>
        }
        results={
          score ? (
            <>
              <ResultItem label="DOTS Score" value={score} decimals={2} />
              <p className="text-sm text-muted-foreground">
                Higher score indicates stronger performance relative to bodyweight.
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Enter bodyweight and total to compute score.</p>
          )
        }
        assumptions={[
          "DOTS normalizes totals across bodyweights but does not replace class rankings.",
          "Input total should be the valid competition total or equivalent standards.",
          "Compares strength output, not technical proficiency.",
        ]}
        references={[
          { label: "OpenPowerlifting DOTS coefficients" },
          { label: "Powerlifting federations score practices" },
        ]}
        copyText={score ? `DOTS score: ${score.toFixed(2)}` : ""}
        onReset={reset}
      />
    </>
  );
}
