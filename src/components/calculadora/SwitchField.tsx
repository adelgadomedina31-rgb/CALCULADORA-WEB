"use client";

import { Switch } from "@/components/ui/switch";
import { FieldHelp } from "./FieldHelp";

/** Pregunta de sí/no con interruptor. */
export function SwitchField({
  id,
  etiqueta,
  ayuda,
  ayudaAmpliada,
  checked,
  onChange,
}: {
  id: string;
  etiqueta: string;
  ayuda?: string;
  ayudaAmpliada?: React.ReactNode;
  checked: boolean;
  onChange: (valor: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border bg-slate-50/60 p-3.5">
      <div className="min-w-0">
        <div className="flex items-center gap-1">
          <label htmlFor={id} className="cursor-pointer text-sm font-semibold">
            {etiqueta}
          </label>
          {ayudaAmpliada && <FieldHelp titulo={etiqueta}>{ayudaAmpliada}</FieldHelp>}
        </div>
        {ayuda && (
          <p id={`${id}-ayuda`} className="text-[13px] leading-snug text-muted-foreground">
            {ayuda}
          </p>
        )}
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} aria-describedby={ayuda ? `${id}-ayuda` : undefined} />
    </div>
  );
}
