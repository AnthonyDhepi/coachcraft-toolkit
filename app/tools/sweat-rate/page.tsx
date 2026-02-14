"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { calculateSweatRate, sweatRateInputSchema } from "@/lib/calculations/sweatRate";
import {
  flOzToLiters,
  getFluidUnit,
  getWeightUnit,
  kgToLb,
  lbToKg,
  litersToFlOz,
} from "@/lib/units";

const defaults = {
  preWeight: "80",
  postWeight: "79",
  duration: "60",
  fluidIntake: "0.5",
  urineLoss: "0",
};

export default function SweatRateToolPage() {
  const { units } = useUnits();
  const fluidUnit = getFluidUnit(units);
  const weightUnit = getWeightUnit(units);

  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateSweatRate> | null>(null);

  const toLiters = (value: number) => (units === "metric" ? value : flOzToLiters(value));
  const toFluidDisplay = (valueLiters: number) => (units === "metric" ? valueLiters : litersToFlOz(valueLiters));

  const calculate = () => {
    const validated = sweatRateInputSchema.safeParse({
      preWeightKg: units === "metric" ? Number(form.preWeight) : lbToKg(Number(form.preWeight)),
      postWeightKg: units === "metric" ? Number(form.postWeight) : lbToKg(Number(form.postWeight)),
      sessionDurationMin: Number(form.duration),
      fluidIntakeL: toLiters(Number(form.fluidIntake)),
      urineLossL: toLiters(Number(form.urineLoss)),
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
    setResult(calculateSweatRate(validated.data));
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

    return `Sweat rate: ${toFluidDisplay(result.sweatRateLPerHour).toFixed(2)} ${fluidUnit}/hr; Suggested intake ${toFluidDisplay(
      result.recommendedLowLPerHour,
    ).toFixed(2)}-${toFluidDisplay(result.recommendedHighLPerHour).toFixed(2)} ${fluidUnit}/hr`;
  }, [result, fluidUnit]);

  return (
    <>
      <ToolVisitTracker slug="sweat-rate" />
      <ToolShell
        title="Sweat Rate & Hydration"
        intro="Estimate hourly fluid losses from session weigh-ins and intake data."
        form={
          <div className="space-y-3">
            <NumberInput
              id="preWeight"
              label="Pre-Session Weight"
              value={form.preWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, preWeight: value }))}
              min={units === "metric" ? 20 : 44}
              max={units === "metric" ? 400 : 882}
              step={0.1}
              unit={weightUnit}
              error={errors.preWeightKg}
            />
            <NumberInput
              id="postWeight"
              label="Post-Session Weight"
              value={form.postWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, postWeight: value }))}
              min={units === "metric" ? 20 : 44}
              max={units === "metric" ? 400 : 882}
              step={0.1}
              unit={weightUnit}
              error={errors.postWeightKg}
            />
            <NumberInput
              id="duration"
              label="Session Duration"
              value={form.duration}
              onChange={(value) => setForm((prev) => ({ ...prev, duration: value }))}
              min={10}
              max={480}
              step={1}
              unit="min"
              error={errors.sessionDurationMin}
            />
            <NumberInput
              id="fluidIntake"
              label="Fluid Intake During Session"
              value={form.fluidIntake}
              onChange={(value) => setForm((prev) => ({ ...prev, fluidIntake: value }))}
              min={0}
              max={units === "metric" ? 10 : 338}
              step={0.1}
              unit={fluidUnit}
              error={errors.fluidIntakeL}
            />
            <NumberInput
              id="urineLoss"
              label="Urine Loss (optional)"
              value={form.urineLoss}
              onChange={(value) => setForm((prev) => ({ ...prev, urineLoss: value }))}
              min={0}
              max={units === "metric" ? 5 : 169}
              step={0.1}
              unit={fluidUnit}
              error={errors.urineLossL}
            />
            <Button type="button" onClick={calculate} className="w-full">
              Calculate Sweat Rate
            </Button>
          </div>
        }
        results={
          result ? (
            <div>
              <ResultItem
                label="Total Sweat Loss"
                value={toFluidDisplay(result.sweatLossL)}
                unit={fluidUnit}
                decimals={2}
              />
              <ResultItem
                label="Sweat Rate"
                value={toFluidDisplay(result.sweatRateLPerHour)}
                unit={`${fluidUnit}/hr`}
                decimals={2}
              />
              <ResultItem
                label="Suggested Intake Range"
                value={`${toFluidDisplay(result.recommendedLowLPerHour).toFixed(2)}-${toFluidDisplay(
                  result.recommendedHighLPerHour,
                ).toFixed(2)}`}
                unit={`${fluidUnit}/hr`}
              />
              <p className="pt-2 text-sm text-muted-foreground">
                Aim to replace around 70-100% of losses based on tolerance and environment.
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Provide pre/post weights and session details.</p>
          )
        }
        assumptions={[
          "1 kg body mass change approximates 1 L fluid shift over short sessions.",
          "Does not account for glycogen-associated water shifts across long durations.",
          "Hydration strategy should also include sodium and practical gut tolerance.",
        ]}
        references={[
          { label: "ACSM fluid replacement guidance" },
          { label: "Sports nutrition hydration consensus statements" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
