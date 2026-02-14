"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { calculateOneRepMax, oneRepMaxInputSchema } from "@/lib/calculations/oneRepMax";
import { formatNumber } from "@/lib/format";
import { getWeightUnit, kgToLb, lbToKg } from "@/lib/units";

const defaults = {
  liftedWeight: "100",
  reps: "5",
};

export default function OneRepMaxToolPage() {
  const { units } = useUnits();
  const unitLabel = getWeightUnit(units);

  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ReturnType<typeof calculateOneRepMax> | null>(null);

  const calculate = () => {
    const liftedWeightKg = units === "metric" ? Number(form.liftedWeight) : lbToKg(Number(form.liftedWeight));

    const validated = oneRepMaxInputSchema.safeParse({
      liftedWeight: liftedWeightKg,
      reps: Number(form.reps),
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
    setResult(calculateOneRepMax(validated.data));
  };

  const reset = () => {
    setForm(defaults);
    setErrors({});
    setResult(null);
  };

  const convertForDisplay = (valueKg: number) => (units === "metric" ? valueKg : kgToLb(valueKg));

  const copyText = useMemo(() => {
    if (!result) {
      return "";
    }

    return `1RM estimate: Epley ${formatNumber(convertForDisplay(result.epley), 1)} ${unitLabel}, Brzycki ${formatNumber(
      convertForDisplay(result.brzycki),
      1,
    )} ${unitLabel}`;
  }, [result, unitLabel]);

  return (
    <>
      <ToolVisitTracker slug="one-rep-max" />
      <ToolShell
        title="One Rep Max (1RM)"
        intro="Estimate your 1RM using Epley and Brzycki formulas from a submaximal set."
        form={
          <div className="space-y-3">
            <NumberInput
              id="liftedWeight"
              label="Lifted Weight"
              value={form.liftedWeight}
              onChange={(value) => setForm((prev) => ({ ...prev, liftedWeight: value }))}
              min={1}
              max={units === "metric" ? 1000 : 2200}
              step={0.5}
              unit={unitLabel}
              error={errors.liftedWeight}
            />
            <NumberInput
              id="reps"
              label="Repetitions"
              value={form.reps}
              onChange={(value) => setForm((prev) => ({ ...prev, reps: value }))}
              min={1}
              max={20}
              step={1}
              unit="reps"
              error={errors.reps}
            />
            <Button type="button" onClick={calculate} className="w-full">
              Calculate 1RM
            </Button>
          </div>
        }
        results={
          result ? (
            <div className="space-y-3">
              <ResultItem label="Epley" value={convertForDisplay(result.epley)} unit={unitLabel} />
              <ResultItem label="Brzycki" value={convertForDisplay(result.brzycki)} unit={unitLabel} />

              <div>
                <p className="pb-1 text-sm font-medium">Estimated Training Percentages</p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>%</TableHead>
                      <TableHead>Estimated Load</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.trainingTable.map((row) => (
                      <TableRow key={row.percent}>
                        <TableCell>{row.percent}%</TableCell>
                        <TableCell>{formatNumber(convertForDisplay(row.weight), 1)} {unitLabel}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Provide load and reps to estimate 1RM.</p>
          )
        }
        assumptions={[
          "Most accurate when reps are generally <= 10 and set effort is high.",
          "Formulas estimate strength from one set and do not replace tested max attempts.",
          "Use conservative loading when applying estimates in training blocks.",
        ]}
        references={[
          { label: "Epley B. NSCA Journal (1985)" },
          { label: "Brzycki M. Journal of Physical Education (1993)" },
        ]}
        copyText={copyText}
        onReset={reset}
      />
    </>
  );
}
