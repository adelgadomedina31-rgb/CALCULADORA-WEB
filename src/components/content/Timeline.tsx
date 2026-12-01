"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";

import { useHoy } from "@/hooks/useHoy";
import { diasFaltantes, fechasDelAnio, textoFaltan } from "@/lib/contenido/fechas-pago";
import { formatearFecha } from "@/lib/format";
import { PARAMETROS } from "@/lib/parametros/parametros";
import { cn } from "@/lib/utils";

/** Línea de tiempo vertical con las fechas del año. Resalta la próxima. */
export function Timeline() {
  const hoy = useHoy();
  const anio = hoy ? Number(hoy.slice(0, 4)) : PARAMETROS.anio;
  let fechas = fechasDelAnio(anio);
  // Si ya pasaron todas, mostrar el año siguiente
  if (hoy && fechas.every((f) => f.fechaLimite < hoy)) fechas = fechasDelAnio(anio + 1);
  const proxima = hoy ? fechas.find((f) => f.fechaLimite >= hoy) : undefined;

  return (
    <div className="max-w-2xl">
      <h2 className="mb-6 text-xl">Año {fechas[0]?.fechaLimite.slice(0, 4)}</h2>
      <ol className="relative grid gap-6 border-l-2 border-slate-200 pl-7">
        {fechas.map((f) => {
          const esProxima = proxima === f;
          const pasada = hoy ? f.fechaLimite < hoy : false;
          return (
            <li key={f.concepto} className="relative">
              <span
                className={cn(
                  "absolute top-5 -left-[37px] size-4 rounded-full border-4 border-background",
                  esProxima ? "bg-primary ring-4 ring-emerald-100" : pasada ? "bg-slate-300" : "bg-emerald-300"
                )}
                aria-hidden="true"
              />
              <div
                className={cn(
                  "rounded-xl border bg-card p-5 shadow-sm transition-shadow",
                  esProxima && "border-primary/50 shadow-md ring-1 ring-primary/30",
                  pasada && "opacity-60"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-primary">{formatearFecha(f.fechaLimite)}</p>
                  {esProxima && hoy && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white">
                      <CalendarClock className="size-3.5" aria-hidden="true" />
                      Próxima · {textoFaltan(diasFaltantes(hoy, f.fechaLimite))}
                    </span>
                  )}
                  {pasada && <span className="text-xs font-medium text-muted-foreground">Ya pasó</span>}
                </div>
                <h3 className="mt-1 text-lg">{f.concepto}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.descripcion}</p>
                {f.calculadora && (
                  <Link
                    href={`/${f.calculadora}`}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    Calcular
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
