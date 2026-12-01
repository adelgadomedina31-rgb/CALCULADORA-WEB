"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";

import { CalculatorGrid } from "@/components/home/CalculatorGrid";
import { coincide } from "@/components/shared/CalculatorSearch";
import { CALCULADORAS, CATEGORIAS } from "@/lib/contenido/calculadoras";
import { cn } from "@/lib/utils";

type Categoria = (typeof CATEGORIAS)[number]["valor"];

/** Buscador + filtros por categoría (chips) del listado de calculadoras. */
export function CalculatorFilter() {
  const [consulta, setConsulta] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("todas");

  const lista = useMemo(
    () =>
      CALCULADORAS.filter(
        (c) => (categoria === "todas" || c.categoria === categoria) && coincide(c, consulta)
      ),
    [consulta, categoria]
  );

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="buscar-calc" className="sr-only">
            Buscar calculadora
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="buscar-calc"
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Buscar: CTS, sueldo, renta…"
            className="h-12 w-full rounded-lg border bg-white pr-3 pl-11 text-base shadow-xs outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        </div>
        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          {CATEGORIAS.map((c) => (
            <button
              key={c.valor}
              type="button"
              aria-pressed={categoria === c.valor}
              onClick={() => setCategoria(c.valor)}
              className={cn(
                "h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
                categoria === c.valor
                  ? "border-primary bg-primary text-white shadow-sm"
                  : "bg-white text-slate-600 hover:border-primary/40 hover:text-primary"
              )}
            >
              {c.etiqueta}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {lista.length} calculadoras encontradas
      </p>

      {lista.length > 0 ? (
        <CalculatorGrid calculadoras={lista} />
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-white py-16 text-center">
          <SearchX className="size-8 text-slate-400" aria-hidden="true" />
          <p className="font-semibold">No encontramos calculadoras</p>
          <p className="text-sm text-muted-foreground">Prueba con otra palabra o elige “Todas”.</p>
        </div>
      )}
    </div>
  );
}
