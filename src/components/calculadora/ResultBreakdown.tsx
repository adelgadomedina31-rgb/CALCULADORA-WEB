import { formatearMonto } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ConceptoResultado } from "@/types";

export function ResultBreakdown({ conceptos }: { conceptos: ConceptoResultado[] }) {
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Detalle de conceptos del resultado</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Concepto</th>
          <th scope="col">Monto</th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {conceptos.map((c) => (
          <tr key={c.clave} className="align-top">
            <th scope="row" className="py-2.5 pr-3 text-left font-normal">
              <span className={cn("block font-medium", c.tipo === "informativo" ? "text-slate-600" : "text-slate-900")}>
                {c.etiqueta}
              </span>
              {c.detalle && <span className="block text-xs text-muted-foreground">{c.detalle}</span>}
            </th>
            <td
              className={cn(
                "py-2.5 text-right font-semibold whitespace-nowrap tabular-nums",
                c.tipo === "ingreso" && "text-ingreso",
                c.tipo === "descuento" && "text-descuento",
                c.tipo === "informativo" && "text-slate-500"
              )}
            >
              {c.tipo === "ingreso" ? "+ " : c.tipo === "descuento" ? "− " : ""}
              {formatearMonto(c.monto)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
