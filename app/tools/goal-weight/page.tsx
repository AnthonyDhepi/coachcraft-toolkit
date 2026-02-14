"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  calculateGoalTimeline,
  calculateTargetWeightFromBodyFat,
  goalTimelineInputSchema,
  targetBodyFatInputSchema,
} from "@/lib/calculations/goalWeight";
import { getWeightUnit, kgToLb, lbToKg } from "@/lib/units";

type Mode = "bodyFat" | "timeline";

const defaults = {
  mode: "bodyFat" as Mode,
  currentWeight: "85",
  currentBf: "20",
  targetBf: "12",
  targetWeight: "78",
  weeklyRate: "0.5",
};

export default function GoalWeightToolPage() {
  const { units } = useUnits();
  const weightUnit = getWeightUnit(units);

  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bodyFatResult, setBodyFatResult] = useState<ReturnType<typeof calculateTargetWeightFromBodyFat> | null>(
    null,
  );
  const [timelineResult, setTimelineResult] = useState<ReturnType<typeof calculateGoalTimeline> | null>(null);

  const calculate = () => {
    setErrors({});

    if (form.mode === "bodyFat") {
      const payload = {
        currentWeightKg: units === "metric" ? Number(form.currentWeight) : lbToKg(Number(form.currentWeight)),
        currentBodyFatPct: Number(form.currentBf),
        targetBodyFatPct: Number(form.targetBf),
      };

      const validated = targetBodyFatInputSchema.safeParse(payload);
      if (!validated.success) {
        const nextErrors: Record<string, string> = {};
        validated.error.issues.forEach((issue) => {
          nextErrors[String(issue.path[0] ?? "form")] = issue.message;
        });
        setErrors(nextErrors);
        setBodyFatResult(null);
        setTimelineResult(null);
        return;
      }

      try {
        setBodyFatResult(calculateTargetWeightFromBodyFat(validated.data));
        setTimelineResult(null);
      } catch (error) {
        setErrors({ form: error instanceof Error ? error.message : "Invalid target body fat setup." });
        setBodyFatResult(null);
        setTimelineResult(null);
      }

      return;
    }

    const payload = {
      currentWeightKg: units === "metric" ? Number(form.currentWeight) : lbToKg(Number(form.currentWeight)),
      targetWeightKg: units === "metric" ? Number(form.targetWeight) : lbToKg(Number(form.targetWeight)),
      weeklyRateKg: units === "metric" ? Number(form.weeklyRate) : lbToKg(Number(form.weeklyRate)),
    };

    const validated = goalTimelineInputSchema.safeParse(payload);
    if (!validated.success) {
      const nextErrors: Record<string, string> = {};
      validated.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0] ?? "form")] = issue.message;
      });
      setErrors(nextErrors);
      setBodyFatResult(null);
      setTimelineResult(null);
      return;
    }

    setTimelineResult(calculateGoalTimeline(validated.data));
    setBodyFatResult(null);
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setBodyFatResult(null);
    setTimelineResult(null);
  };

  const convertWeight = (valueKg: number) => (units === "metric" ? valueKg : kgToLb(valueKg));

  const copyText = useMemo(() => {
    if (bodyFatResult) {
      return `Target weight at ${form.targetBf}% body fat: ${convertWeight(bodyFatResult.targetWeightKg).toFixed(1)} ${weightUnit}`;
    }

    if (timelineResult) {
      return `Goal timeline: ${timelineResult.weeks.toFixed(1)} weeks for ${timelineResult.direction}`;
    }

    return "";
  }, [bodyFatResult, timelineResult, form.targetBf, weightUnit]);

  return (
    <>
      <ToolVisitTracker slug="goal-weight" />
      <ToolShell
        title="Target Body Weight"
        intro="Estimate target weight from desired body-fat percentage or project time to goal at a weekly rate."
        form={
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="mode" className="text-sm font-medium">
                Mode
              </label>
              <Select value={form.mode} onValueChange={(value) => setForm((prev) => ({ ...prev, mode: value as Mode }))}>
                <SelectTrigger id="mode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bodyFat">Target weight from target BF%</SelectItem>
                  <SelectItem value="timeline">Timeline from weekly rate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <NumberInput
              id="currentWeight"
              label="Current Weight"
              value={form.currentWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, currentWeight: value }))}
              min={units === "metric" ? 30 : 66}
              max={units === "metric" ? 350 : 770}
              step={0.1}
              unit={weightUnit}
              error={errors.currentWeightKg}
            />

            {form.mode === "bodyFat" ? (
              <>
                <NumberInput
                  id="currentBf"
                  label="Current Body Fat"
                  value={form.currentBf}
                  onChange={(value) => setForm((prev) => ({ ...prev, currentBf: value }))}
                  min={3}
                  max={70}
                  step={0.1}
                  unit="%"
                  error={errors.currentBodyFatPct}
                />
                <NumberInput
                  id="targetBf"
                  label="Target Body Fat"
                  value={form.targetBf}
                  onChange={(value) => setForm((prev) => ({ ...prev, targetBf: value }))}
                  min={3}
                  max={50}
                  step={0.1}
                  unit="%"
                  error={errors.targetBodyFatPct}
                />
              </>
            ) : (
              <>
                <NumberInput
                  id="targetWeight"
                  label="Target Weight"
                  value={form.targetWeight}
                  onChange={(value) => setForm((prev) => ({ ...prev, targetWeight: value }))}
                  min={units === "metric" ? 30 : 66}
                  max={units === "metric" ? 350 : 770}
                  step={0.1}
                  unit={weightUnit}
                  error={errors.targetWeightKg}
                />
                <NumberInput
                  id="weeklyRate"
                  label="Weekly Loss/Gain Rate"
                  value={form.weeklyRate}
                  onChange={(value) => setForm((prev) => ({ ...prev, weeklyRate: value }))}
                  min={units === "metric" ? 0.05 : 0.11}
                  max={units === "metric" ? 3 : 6.6}
                  step={0.05}
                  unit={`${weightUnit}/week`}
                  error={errors.weeklyRateKg}
                />
              </>
            )}

            {errors.form ? <p className="text-sm text-red-600">{errors.form}</p> : null}
            <Button type="button" onClick={calculate} className="w-full">
              Calculate Goal
            </Button>
          </div>
        }
        results={
          bodyFatResult ? (
            <div>
              <ResultItem label="Estimated Lean Mass" value={convertWeight(bodyFatResult.leanMassKg)} unit={weightUnit} />
              <ResultItem
                label="Target Weight"
                value={convertWeight(bodyFatResult.targetWeightKg)}
                unit={weightUnit}
              />
            </div>
          ) : timelineResult ? (
            <div>
              <ResultItem
                label="Weight Change Needed"
                value={convertWeight(Math.abs(timelineResult.deltaKg))}
                unit={weightUnit}
              />
              <ResultItem label="Direction" value={timelineResult.direction} />
              <ResultItem label="Estimated Time" value={timelineResult.weeks} unit="weeks" />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Choose a mode and run the estimate.</p>
          )
        }
        assumptions={[
          "Body-fat mode assumes lean mass is maintained.",
          "Timeline mode assumes a constant weekly change rate.",
          "Real-world progress is non-linear and affected by adherence and recovery.",
        ]}
        references={[
          { label: "Body composition planning methods used in coaching practice" },
          { label: "Rate-of-loss and gain recommendations in sports nutrition literature" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
