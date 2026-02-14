"use client";

import { useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { convertPace, paceInputSchema } from "@/lib/calculations/basicTools";

const defaults = {
  minutes: "5",
  seconds: "0",
  unit: "km" as "km" | "mile",
};

function formatPace(minutes: number) {
  const whole = Math.floor(minutes);
  const seconds = Math.round((minutes - whole) * 60);
  return `${whole}:${String(seconds).padStart(2, "0")}`;
}

export default function PaceConverterPage() {
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof convertPace> | null>(null);

  const calculate = () => {
    const validated = paceInputSchema.safeParse({
      minutes: Number(form.minutes),
      seconds: Number(form.seconds),
      unit: form.unit,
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
    setResult(convertPace(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  return (
    <>
      <ToolVisitTracker slug="pace-converter" />
      <ToolShell
        title="Pace Converter"
        intro="Convert running pace and speed between min/km, min/mile, km/h, and mph."
        form={
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <NumberInput
                id="minutes"
                label="Pace Minutes"
                value={form.minutes}
                onChange={(value) => setForm((prev) => ({ ...prev, minutes: value }))}
                min={0}
                max={59}
                step={1}
                error={errors.minutes}
              />
              <NumberInput
                id="seconds"
                label="Pace Seconds"
                value={form.seconds}
                onChange={(value) => setForm((prev) => ({ ...prev, seconds: value }))}
                min={0}
                max={59}
                step={1}
                error={errors.seconds}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pace-unit" className="text-sm font-medium">
                Input pace unit
              </label>
              <Select
                value={form.unit}
                onValueChange={(value) => setForm((prev) => ({ ...prev, unit: value as "km" | "mile" }))}
              >
                <SelectTrigger id="pace-unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="km">min/km</SelectItem>
                  <SelectItem value="mile">min/mile</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="button" onClick={calculate} className="w-full">
              Convert Pace
            </Button>
          </div>
        }
        results={
          result ? (
            <div>
              <ResultItem label="Pace" value={formatPace(result.minPerKm)} unit="min/km" />
              <ResultItem label="Pace" value={formatPace(result.minPerMile)} unit="min/mile" />
              <ResultItem label="Speed" value={result.kmh} unit="km/h" decimals={2} />
              <ResultItem label="Speed" value={result.mph} unit="mph" decimals={2} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Enter a pace to convert units.</p>
          )
        }
        assumptions={[
          "Conversion assumes constant pace over distance.",
          "Rounding to nearest second may slightly change derived speed.",
        ]}
        references={[{ label: "Standard distance conversion: 1 mile = 1.609344 km" }]}
        copyText={
          result
            ? `Pace: ${formatPace(result.minPerKm)} min/km | ${formatPace(result.minPerMile)} min/mile | ${result.kmh.toFixed(
                2,
              )} km/h`
            : ""
        }
        onReset={reset}
      />
    </>
  );
}
