"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { IconBadge } from "@/components/shared/IconBadge";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { cn } from "@/lib/utils";
import type { CalculadoraMeta } from "@/types";

export function normalizar(texto: string): string {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function coincide(calc: CalculadoraMeta, consulta: string): boolean {
  const q = normalizar(consulta.trim());
  if (!q) return true;
  return [calc.titulo, calc.descripcion, ...calc.palabrasClave].some((t) => normalizar(t).includes(q));
}

/** Buscador de calculadoras con lista de sugerencias accesible (teclado y lector de pantalla). */
export function CalculatorSearch({
  className,
  placeholder = "¿Qué quieres calcular? Ej.: CTS, gratificación…",
}: {
  className?: string;
  placeholder?: string;
}) {
  const router = useRouter();
  const id = useId();
  const [consulta, setConsulta] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);

  const resultados = useMemo(
    () => CALCULADORAS_DISPONIBLES.filter((c) => coincide(c, consulta)),
    [consulta]
  );

  const ir = (calc: CalculadoraMeta) => {
    setAbierto(false);
    router.push(`/${calc.slug}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAbierto(true);
      setActivo((a) => Math.min(a + 1, resultados.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActivo((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const elegido = resultados[activo];
      if (elegido) ir(elegido);
    } else if (e.key === "Escape") {
      setAbierto(false);
    }
  };

  const mostrar = abierto;

  return (
    <div className={cn("relative w-full", className)}>
      <label htmlFor={`${id}-input`} className="sr-only">
        Buscar calculadora
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
      <input
        id={`${id}-input`}
        type="search"
        role="combobox"
        autoComplete="off"
        aria-expanded={mostrar}
        aria-controls={`${id}-lista`}
        aria-activedescendant={mostrar && resultados[activo] ? `${id}-op-${activo}` : undefined}
        value={consulta}
        placeholder={placeholder}
        onChange={(e) => {
          setConsulta(e.target.value);
          setActivo(0);
          setAbierto(true);
        }}
        onFocus={() => setAbierto(true)}
        onBlur={() => setTimeout(() => setAbierto(false), 150)}
        onKeyDown={onKeyDown}
        className="h-14 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-12 text-base shadow-sm outline-none transition-shadow placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
      {mostrar && (
        <ul
          id={`${id}-lista`}
          role="listbox"
          aria-label="Calculadoras"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border bg-white p-1.5 shadow-lg animate-in fade-in-0 slide-in-from-top-1"
        >
          {resultados.length === 0 ? (
            <li className="px-3 py-4 text-sm text-muted-foreground">
              No encontramos esa calculadora. Prueba con “CTS” o “sueldo”.
            </li>
          ) : (
            resultados.map((c, i) => (
              <li
                key={c.slug}
                id={`${id}-op-${i}`}
                role="option"
                aria-selected={i === activo}
                onMouseDown={(e) => {
                  e.preventDefault();
                  ir(c);
                }}
                onMouseEnter={() => setActivo(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left",
                  i === activo && "bg-slate-50"
                )}
              >
                <IconBadge icono={c.icono} color={c.color} tamano="sm" />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{c.titulo}</span>
                  <span className="block text-xs text-muted-foreground">{c.descripcion}</span>
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
