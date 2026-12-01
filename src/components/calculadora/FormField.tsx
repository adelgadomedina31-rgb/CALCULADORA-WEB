"use client";

import { CircleAlert } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { FieldHelp } from "./FieldHelp";

export interface PropsAccesibles {
  id: string;
  "aria-describedby": string;
  "aria-invalid": boolean;
}

/**
 * Campo de formulario: etiqueta, ayuda corta, ícono (i) y mensaje de error.
 * Entrega al hijo los atributos de accesibilidad.
 */
export function FormField({
  id,
  etiqueta,
  ayuda,
  ayudaAmpliada,
  error,
  opcional,
  className,
  children,
}: {
  id: string;
  etiqueta: string;
  ayuda?: string;
  ayudaAmpliada?: React.ReactNode;
  error?: string;
  opcional?: boolean;
  className?: string;
  children: (props: PropsAccesibles) => React.ReactNode;
}) {
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="flex items-center gap-1">
        <Label htmlFor={id}>
          {etiqueta}
          {opcional && <span className="font-normal text-muted-foreground">(opcional)</span>}
        </Label>
        {ayudaAmpliada && <FieldHelp titulo={etiqueta}>{ayudaAmpliada}</FieldHelp>}
      </div>
      {children({
        id,
        "aria-describedby": [ayuda ? idAyuda : "", error ? idError : ""].filter(Boolean).join(" "),
        "aria-invalid": Boolean(error),
      })}
      {error ? (
        <p id={idError} role="alert" className="flex items-center gap-1.5 text-sm font-medium text-destructive">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : (
        ayuda && (
          <p id={idAyuda} className="text-[13px] leading-snug text-muted-foreground">
            {ayuda}
          </p>
        )
      )}
    </div>
  );
}

/** Bloque del formulario con título numerado: "1. Tu régimen". */
export function FormSection({
  numero,
  titulo,
  children,
}: {
  numero: number;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="grid gap-5 border-t pt-6 first:border-t-0 first:pt-0">
      <legend className="mb-1 flex items-center gap-2.5 font-heading text-base font-bold text-slate-900">
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary text-sm text-white">
          {numero}
        </span>
        {titulo}
      </legend>
      {children}
    </fieldset>
  );
}
