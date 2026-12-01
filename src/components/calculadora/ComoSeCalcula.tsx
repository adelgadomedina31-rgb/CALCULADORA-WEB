import { Scale } from "lucide-react";
import { FormulaBlock } from "@/components/content/FormulaBlock";
import { formatearMonto } from "@/lib/format";
import type { ExplicacionCalculo } from "@/types";

export function ComoSeCalcula({ explicacion }: { explicacion: ExplicacionCalculo }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
      <div className="grid gap-6 rounded-xl border bg-card p-5 shadow-sm sm:p-7">
        <h2 className="text-xl">Paso a paso</h2>
        <ol className="grid gap-5">
          {explicacion.pasos.map((p, i) => (
            <li key={p.titulo} className="flex gap-4">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary">
                {i + 1}
              </span>
              <div>
                <h3 className="text-base text-slate-900">{p.titulo}</h3>
                <p className="mt-0.5 text-[15px] text-slate-600">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="grid gap-3">
          {explicacion.formula.map((f) => (
            <FormulaBlock key={f.titulo} {...f} />
          ))}
        </div>
      </div>

      <div className="grid content-start gap-6">
        <div className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">Ejemplo</p>
          <h3 className="mt-1 text-base">{explicacion.ejemplo.titulo}</h3>
          <dl className="mt-4 divide-y text-sm">
            {explicacion.ejemplo.lineas.map((l, i) => {
              const ultimo = i === explicacion.ejemplo.lineas.length - 1;
              return (
                <div key={l.texto} className="flex justify-between gap-3 py-2">
                  <dt className={ultimo ? "font-semibold" : "text-slate-600"}>{l.texto}</dt>
                  {l.monto !== undefined && (
                    <dd className={ultimo ? "font-bold text-primary tabular-nums" : "font-medium tabular-nums"}>
                      {formatearMonto(l.monto)}
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
        <div className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <h3 className="flex items-center gap-2 text-base">
            <Scale className="size-5 text-primary" aria-hidden="true" />
            Base legal
          </h3>
          <ul className="mt-3 grid gap-1.5 text-sm text-slate-600">
            {explicacion.baseLegal.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
