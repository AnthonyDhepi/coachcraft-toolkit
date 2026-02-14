import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type NumberInputProps = {
  id: string;
  label: string;
  value: number | string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
};

export function NumberInput({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  placeholder,
  error,
  disabled,
}: NumberInputProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(error && "border-red-500 focus-visible:ring-red-500")}
        />
        {unit ? (
          <span className="pointer-events-none absolute right-3 top-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
