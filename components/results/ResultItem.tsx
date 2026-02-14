import { formatNumber } from "@/lib/format";

type ResultItemProps = {
  label: string;
  value: number | string;
  unit?: string;
  decimals?: number;
};

export function ResultItem({ label, value, unit, decimals = 1 }: ResultItemProps) {
  const displayed = typeof value === "number" ? formatNumber(value, decimals) : value;

  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-dashed py-2 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-right text-base font-semibold">
        {displayed}
        {unit ? ` ${unit}` : ""}
      </span>
    </div>
  );
}
