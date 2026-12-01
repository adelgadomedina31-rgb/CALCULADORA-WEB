import Link from "next/link";
import { Coins, Landmark, Users } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { ASIGNACION_FAMILIAR, ACTUALIZADO_AL, PARAMETROS } from "@/lib/parametros/parametros";
import { formatearFecha, formatearMontoCorto } from "@/lib/format";

const ITEMS = [
  {
    etiqueta: "Remuneración mínima (RMV)",
    valor: formatearMontoCorto(PARAMETROS.rmv),
    nota: `Desde ${formatearFecha(PARAMETROS.rmvVigenteDesde)}`,
    icono: Coins,
  },
  {
    etiqueta: `UIT ${PARAMETROS.anio}`,
    valor: formatearMontoCorto(PARAMETROS.uit),
    nota: "Unidad Impositiva Tributaria",
    icono: Landmark,
  },
  {
    etiqueta: "Asignación familiar",
    valor: formatearMontoCorto(ASIGNACION_FAMILIAR),
    nota: "10% de la RMV",
    icono: Users,
  },
];

export function ParametersStrip() {
  return (
    <section aria-labelledby="parametros-titulo">
      <Container>
        <div className="rounded-xl border bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 id="parametros-titulo" className="text-base text-slate-900">
              Valores vigentes
            </h2>
            <p className="text-xs text-muted-foreground">
              Actualizado al {formatearFecha(ACTUALIZADO_AL)} ·{" "}
              <Link href="/parametros" className="font-semibold text-primary hover:underline">
                Ver todos
              </Link>
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {ITEMS.map(({ etiqueta, valor, nota, icono: Icono }) => (
              <li key={etiqueta} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm">
                  <Icono className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-muted-foreground">{etiqueta}</p>
                  <p className="font-heading text-xl font-bold text-slate-900 tabular-nums">{valor}</p>
                  <p className="text-[11px] text-slate-500">{nota}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
