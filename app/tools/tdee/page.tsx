"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACTIVITY_FACTORS, calculateTdee, tdeeInputSchema } from "@/lib/calculations/tdee";

const defaults = {
  bmr: "1600",
  activity: "moderate" as keyof typeof ACTIVITY_FACTORS,
};

export default function TdeeToolPage() {
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<number | null>(null);

  const activityDetail = useMemo(() => ACTIVITY_FACTORS[form.activity], [form.activity]);

  const calculate = () => {
    const validated = tdeeInputSchema.safeParse({
      bmr: Number(form.bmr),
      activity: form.activity,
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

    setErrors({});
    setResult(calculateTdee(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  return (
    <>
      <ToolVisitTracker slug="tdee" />
      <ToolShell
        title="TDEE Calculator"
        intro="Estimate daily maintenance calories by multiplying BMR with an activity factor."
        form={
          <div className="space-y-3">
            <NumberInput
              id="bmr"
              label="BMR"
              value={form.bmr}
              onChange={(value) => setForm((prev) => ({ ...prev, bmr: value }))}
              min={500}
              max={5000}
              step={1}
              unit="kcal/day"
              error={errors.bmr}
            />
            <div className="space-y-1.5">
              <label htmlFor="activity" className="text-sm font-medium">
                Activity Level
              </label>
              <Select
                value={form.activity}
                onValueChange={(value) =>
                  setForm((prev) => ({ ...prev, activity: value as keyof typeof ACTIVITY_FACTORS }))
                }
              >
                <SelectTrigger id="activity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(ACTIVITY_FACTORS).map(([key, item]) => (
                    <SelectItem key={key} value={key}>
                      {item.label} ({item.factor})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Selected factor: {activityDetail.factor} ({activityDetail.label})
              </p>
            </div>
            <Button type="button" onClick={calculate} className="w-full">
              Calculate TDEE
            </Button>
          </div>
        }
        results={
          result ? (
            <>
              <ResultItem label="Maintenance Calories" value={result} unit="kcal/day" decimals={0} />
              <p className="text-sm text-muted-foreground">
                Use this as your baseline daily intake and adjust by progress and adherence.
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Enter your BMR and activity level.</p>
          )
        }
        assumptions={[
          "TDEE = BMR x activity factor.",
          "Activity multipliers are broad buckets and not lab measurements.",
          "Real maintenance can shift with NEAT, training phase, and stress.",
        ]}
        references={[{ label: "Common coaching practice for TDEE estimation" }]}
        copyText={result ? `Estimated TDEE: ${result.toFixed(0)} kcal/day` : ""}
        onReset={reset}
      />
    </>
  );
}
