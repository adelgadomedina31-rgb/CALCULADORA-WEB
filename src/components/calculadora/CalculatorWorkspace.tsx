"use client";

import { Calculator, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ErrorBoundary } from "./ErrorBoundary";

/**
 * Escritorio: formulario (60%) a la izquierda y resultado fijo (40%) a la derecha.
 * Celular: formulario → botón Calcular → resultado debajo.
 */
export function CalculatorWorkspace({
  onSubmit,
  onLimpiar,
  formulario,
  resultado,
  refResultado,
}: {
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onLimpiar: () => void;
  formulario: React.ReactNode;
  resultado: React.ReactNode;
  refResultado: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
      <form
        onSubmit={onSubmit}
        noValidate
        className="grid gap-6 rounded-xl border bg-card p-5 shadow-sm sm:p-7"
      >
        {formulario}
        <div className="flex flex-col-reverse gap-2 border-t pt-6 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" size="lg" onClick={onLimpiar}>
            <RotateCcw aria-hidden="true" />
            Limpiar
          </Button>
          <Button type="submit" size="lg" className="sm:min-w-44">
            <Calculator aria-hidden="true" />
            Calcular
          </Button>
        </div>
      </form>
      <div ref={refResultado} className="scroll-mt-20 lg:sticky lg:top-24 lg:self-start">
        <ErrorBoundary>{resultado}</ErrorBoundary>
      </div>
    </div>
  );
}
