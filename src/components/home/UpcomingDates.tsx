"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useHoy } from "@/hooks/useHoy";
import { diasFaltantes, proximasFechas, textoFaltan } from "@/lib/contenido/fechas-pago";
import { formatearFecha } from "@/lib/format";

export function UpcomingDates() {
  const hoy = useHoy();

  if (!hoy) {
    return (
      <div className="grid gap-3 sm:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-36 rounded-lg" />
        ))}
      </div>
    );
  }

  const fechas = proximasFechas(hoy, 3);

  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {fechas.map((f, i) => {
        const dias = diasFaltantes(hoy, f.fechaLimite);
        return (
          <li
            key={f.concepto + f.fechaLimite}
            className={
              i === 0
                ? "rounded-lg border border-emerald-300 bg-gradient-to-br from-emerald-600 to-emerald-700 p-5 text-white shadow-md"
                : "rounded-lg border bg-card p-5 shadow-sm"
            }
          >
            <div className="flex items-center justify-between gap-2">
              <CalendarClock
                className={i === 0 ? "size-5 text-emerald-100" : "size-5 text-primary"}
                aria-hidden="true"
              />
              <span
                className={
                  i === 0
                    ? "rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold"
                    : "rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-accent-foreground"
                }
              >
                {textoFaltan(dias)}
              </span>
            </div>
            <p className="mt-4 font-heading text-lg font-bold">{f.concepto}</p>
            <p className={i === 0 ? "text-sm text-emerald-50" : "text-sm text-muted-foreground"}>
              Hasta el {formatearFecha(f.fechaLimite)}
            </p>
            {f.calculadora && (
              <Link
                href={`/${f.calculadora}`}
                className={
                  i === 0
                    ? "mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline"
                    : "mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                }
              >
                Calcular
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
