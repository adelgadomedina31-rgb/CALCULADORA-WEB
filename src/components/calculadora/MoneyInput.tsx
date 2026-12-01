"use client";

import { cn } from "@/lib/utils";

/** Campo de monto con prefijo S/. Usar con register(..., { valueAsNumber: true }). */
export function MoneyInput({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <div className="relative">
      <span
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-base font-semibold text-slate-500"
        aria-hidden="true"
      >
        S/
      </span>
      <input
        type="number"
        inputMode="decimal"
        step="0.01"
        min="0"
        placeholder="0.00"
        className={cn(
          "flex h-11 w-full rounded-md border border-input bg-card py-1 pr-3 pl-10 text-base font-medium tabular-nums shadow-xs outline-none transition-[color,box-shadow] placeholder:font-normal placeholder:text-muted-foreground/70",
          "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/25",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
          className
        )}
        {...props}
      />
    </div>
  );
}

/** Campo numérico simple (días, etc.). */
export function NumberInput({ className, sufijo, ...props }: Omit<React.ComponentProps<"input">, "type"> & { sufijo?: string }) {
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="numeric"
        min="0"
        className={cn(
          "flex h-11 w-full rounded-md border border-input bg-card px-3 py-1 text-base font-medium tabular-nums shadow-xs outline-none transition-[color,box-shadow]",
          sufijo && "pr-14",
          "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/25",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
          className
        )}
        {...props}
      />
      {sufijo && (
        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-slate-500" aria-hidden="true">
          {sufijo}
        </span>
      )}
    </div>
  );
}
