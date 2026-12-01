"use client";

import { Building, Building2, Store } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { REGIMENES } from "@/lib/parametros/parametros";
import type { RegimenLaboral } from "@/types";

const ICONOS = { general: Building2, pequena: Building, micro: Store } as const;

/** General / Pequeña empresa / Microempresa como tarjetas seleccionables. */
export function RegimenSelector({
  value,
  onChange,
  id,
}: {
  value: RegimenLaboral;
  onChange: (valor: RegimenLaboral) => void;
  id?: string;
}) {
  return (
    <RadioGroupPrimitive.Root
      id={id}
      value={value}
      onValueChange={(v) => onChange(v as RegimenLaboral)}
      aria-label="Régimen laboral"
      className="grid gap-2 sm:grid-cols-3"
    >
      {(Object.keys(REGIMENES) as RegimenLaboral[]).map((clave) => {
        const r = REGIMENES[clave];
        const Icono = ICONOS[clave];
        return (
          <RadioGroupPrimitive.Item
            key={clave}
            value={clave}
            className="group flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-3 text-left transition-all outline-none hover:border-primary/40 focus-visible:ring-[3px] focus-visible:ring-primary/30 data-[state=checked]:border-primary data-[state=checked]:bg-primary-soft data-[state=checked]:ring-1 data-[state=checked]:ring-primary sm:flex-col sm:gap-2"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-data-[state=checked]:bg-primary group-data-[state=checked]:text-white">
              <Icono className="size-[18px]" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">{r.nombre}</span>
              <span className="block text-xs leading-snug text-muted-foreground">{r.descripcion}</span>
            </span>
          </RadioGroupPrimitive.Item>
        );
      })}
    </RadioGroupPrimitive.Root>
  );
}
