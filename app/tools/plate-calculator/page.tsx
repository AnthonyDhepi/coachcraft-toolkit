"use client";

import { useMemo, useState } from "react";

import { ToolShell } from "@/components/ToolShell";
import { NumberInput } from "@/components/inputs/NumberInput";
import { ToolVisitTracker } from "@/components/navigation/ToolVisitTracker";
import { ResultItem } from "@/components/results/ResultItem";
import { useUnits } from "@/components/providers/units-provider";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { calculatePlateLoad, plateInputSchema } from "@/lib/calculations/basicTools";
import { getWeightUnit } from "@/lib/units";

const METRIC_PLATES = [25, 20, 15, 10, 5, 2.5, 1.25, 0.5];
const IMPERIAL_PLATES = [45, 35, 25, 10, 5, 2.5];

export default function PlateCalculatorPage() {
  const { units } = useUnits();
  const weightUnit = getWeightUnit(units);
  const defaultBar = units === "metric" ? "20" : "45";

  const [targetWeight, setTargetWeight] = useState(units === "metric" ? "100" : "225");
  const [barWeight, setBarWeight] = useState(defaultBar);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculatePlateLoad> | null>(null);

  const availablePlates = useMemo(
    () => (units === "metric" ? METRIC_PLATES : IMPERIAL_PLATES),
    [units],
  );

  const calculate = () => {
    const validated = plateInputSchema.safeParse({
      targetWeight: Number(targetWeight),
      barWeight: Number(barWeight),
      plates: availablePlates,
    });

    if (!validated.success) {
      setError(validated.error.issues[0]?.message ?? "Invalid input values.");
      setResult(null);
      return;
    }

    try {
      setError(null);
      setResult(calculatePlateLoad(validated.data));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not compute plate loading.");
      setResult(null);
    }
  };

  const reset = () => {
    setTargetWeight(units === "metric" ? "100" : "225");
    setBarWeight(defaultBar);
    setError(null);
    setResult(null);
  };

  return (
    <>
      <ToolVisitTracker slug="plate-calculator" />
      <ToolShell
        title="Plate Calculator"
        intro="Compute the plate stack per side for a target barbell load."
        form={
          <div className="space-y-3">
            <NumberInput
              id="target"
              label="Target Total Weight"
              value={targetWeight}
              onChange={setTargetWeight}
              min={1}
              max={2000}
              step={0.5}
              unit={weightUnit}
            />
            <NumberInput
              id="bar"
              label="Bar Weight"
              value={barWeight}
              onChange={setBarWeight}
              min={1}
              max={100}
              step={0.5}
              unit={weightUnit}
            />
            <p className="text-xs text-muted-foreground">
              Plate set: {availablePlates.join(", ")} {weightUnit}
            </p>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <Button type="button" onClick={calculate} className="w-full">
              Calculate Plates
            </Button>
          </div>
        }
        results={
          result ? (
            <div className="space-y-3">
              <ResultItem label="Load Per Side" value={result.perSide} unit={weightUnit} decimals={2} />
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plate</TableHead>
                    <TableHead>Count per side</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.used.map((item) => (
                    <TableRow key={item.plate}>
                      <TableCell>
                        {item.plate} {weightUnit}
                      </TableCell>
                      <TableCell>{item.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground">Remaining unmatched load per side: {result.remainder.toFixed(2)} {weightUnit}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Set target and bar weight to calculate plate stacks.</p>
          )
        }
        assumptions={[
          "Greedy plate selection from largest to smallest available plate.",
          "Assumes symmetrical loading and standard barbell setup.",
          "Small remainder can occur when exact matching is impossible.",
        ]}
        references={[
          { label: "Barbell loading conventions used in strength training" },
        ]}
        copyText={
          result
            ? `Plate plan per side: ${result.used.map((item) => `${item.count}x${item.plate}${weightUnit}`).join(", ")}`
            : ""
        }
        onReset={reset}
      />
    </>
  );
}
