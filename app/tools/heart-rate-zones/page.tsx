"use client";

import { useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { calculateHeartRateZones, heartRateInputSchema } from "@/lib/calculations/heartRate";
import { formatNumber } from "@/lib/format";

const defaults = {
  age: "30",
  restingHr: "60",
};

export default function HeartRateZonesPage() {
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateHeartRateZones> | null>(null);

  const calculate = () => {
    const validated = heartRateInputSchema.safeParse({
      age: Number(form.age),
      restingHr: Number(form.restingHr),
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
    setResult(calculateHeartRateZones(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  return (
    <>
      <ToolVisitTracker slug="heart-rate-zones" />
      <ToolShell
        title="Target Heart Rate Zones"
        intro="Use the Karvonen heart-rate-reserve method to define aerobic training zones."
        form={
          <div className="space-y-3">
            <NumberInput
              id="age"
              label="Age"
              value={form.age}
              onChange={(value) => setForm((prev) => ({ ...prev, age: value }))}
              min={12}
              max={100}
              step={1}
              unit="years"
              error={errors.age}
            />
            <NumberInput
              id="resting"
              label="Resting Heart Rate"
              value={form.restingHr}
              onChange={(value) => setForm((prev) => ({ ...prev, restingHr: value }))}
              min={30}
              max={120}
              step={1}
              unit="bpm"
              error={errors.restingHr}
            />
            <Button type="button" onClick={calculate} className="w-full">
              Calculate Zones
            </Button>
          </div>
        }
        results={
          result ? (
            <div className="space-y-3">
              <ResultItem label="Estimated Max HR" value={result.maxHr} unit="bpm" decimals={0} />
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone</TableHead>
                    <TableHead>Range (bpm)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.zones.map((zone) => (
                    <TableRow key={zone.name}>
                      <TableCell>{zone.name}</TableCell>
                      <TableCell>
                        {formatNumber(zone.min, 0)}-{formatNumber(zone.max, 0)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Enter age and resting heart rate to generate zones.</p>
          )
        }
        assumptions={[
          "Max HR estimated as 220 - age; lab testing is more precise.",
          "Karvonen uses resting HR and HR reserve for individualized zone ranges.",
          "Daily stress, temperature, and fatigue can shift practical ranges.",
        ]}
        references={[
          { label: "Karvonen MJ et al., Annales Medicinae Experimentalis (1957)" },
          { label: "ACSM guidelines for exercise testing and prescription" },
        ]}
        copyText={
          result
            ? `Heart-rate zones (bpm): ${result.zones
                .map((zone) => `${zone.name} ${zone.min.toFixed(0)}-${zone.max.toFixed(0)}`)
                .join(", ")}`
            : ""
        }
        onReset={reset}
      />
    </>
  );
}
