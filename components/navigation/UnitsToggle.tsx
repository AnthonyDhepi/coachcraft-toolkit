"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useUnits } from "@/components/providers/units-provider";

export function UnitsToggle() {
  const { units, toggleUnits } = useUnits();

  return (
    <div className="flex items-center gap-2 rounded-md border border-border/60 bg-card px-3 py-1.5">
      <Label htmlFor="units-toggle" className="text-xs text-muted-foreground">
        Metric
      </Label>
      <Switch id="units-toggle" checked={units === "imperial"} onCheckedChange={toggleUnits} />
      <Label htmlFor="units-toggle" className="text-xs text-muted-foreground">
        Imperial
      </Label>
    </div>
  );
}
