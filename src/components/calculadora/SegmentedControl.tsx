"use client";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

/** Selector de opciones tipo "pastillas" (Julio / Diciembre, EsSalud / EPS…). */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  opciones,
  ariaLabel,
  id,
  className,
}: {
  value: T;
  onChange: (valor: T) => void;
  opciones: { valor: T; etiqueta: string; detalle?: string }[];
  ariaLabel: string;
  id?: string;
  className?: string;
}) {
  return (
    <RadioGroupPrimitive.Root
      id={id}
      value={value}
      onValueChange={(v) => onChange(v as T)}
      aria-label={ariaLabel}
      className={cn("grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-slate-100 p-1", className)}
    >
      {opciones.map((o) => (
        <RadioGroupPrimitive.Item
          key={o.valor}
          value={o.valor}
          className="flex min-h-10 cursor-pointer flex-col items-center justify-center rounded-md px-3 py-1.5 text-sm font-semibold text-slate-600 transition-all outline-none hover:text-slate-900 focus-visible:ring-[3px] focus-visible:ring-primary/30 data-[state=checked]:bg-white data-[state=checked]:text-primary data-[state=checked]:shadow-sm"
        >
          {o.etiqueta}
          {o.detalle && <span className="text-[11px] font-medium text-muted-foreground">{o.detalle}</span>}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
