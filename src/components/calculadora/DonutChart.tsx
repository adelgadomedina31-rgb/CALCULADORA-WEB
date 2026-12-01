import { formatearMonto } from "@/lib/format";

/** Gráfico de dona simple: neto vs. descuentos (SVG, sin librerías). */
export function DonutChart({ neto, descuentos }: { neto: number; descuentos: number }) {
  const total = neto + descuentos;
  const pctNeto = total > 0 ? neto / total : 0;
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <figure className="flex items-center gap-5 rounded-lg bg-slate-50 p-4">
      <svg viewBox="0 0 100 100" className="size-24 shrink-0 -rotate-90" role="img" aria-label={`Neto ${Math.round(pctNeto * 100)}% y descuentos ${Math.round((1 - pctNeto) * 100)}%`}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#fecaca" strokeWidth="14" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#16a34a"
          strokeWidth="14"
          strokeDasharray={`${c * pctNeto} ${c}`}
          strokeLinecap="round"
        />
      </svg>
      <figcaption className="grid gap-2 text-sm">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-ingreso" aria-hidden="true" />
          Neto: <strong className="tabular-nums">{formatearMonto(neto)}</strong>
          <span className="text-muted-foreground">({Math.round(pctNeto * 100)}%)</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-red-200" aria-hidden="true" />
          Descuentos: <strong className="tabular-nums">{formatearMonto(descuentos)}</strong>
        </span>
      </figcaption>
    </figure>
  );
}
