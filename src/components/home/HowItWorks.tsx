import { Download, Keyboard, Sparkles } from "lucide-react";

const PASOS = [
  { titulo: "Ingresa tus datos", texto: "Sueldo, fechas y régimen. Te explicamos cada campo.", icono: Keyboard },
  { titulo: "Ve el resultado", texto: "Al instante, con el detalle de cada concepto.", icono: Sparkles },
  { titulo: "Descarga el detalle", texto: "Pronto: reporte PDF con el paso a paso y la base legal.", icono: Download },
];

export function HowItWorks() {
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {PASOS.map(({ titulo, texto, icono: Icono }, i) => (
        <li key={titulo} className="relative rounded-lg border bg-card p-6 shadow-sm">
          <span className="absolute top-5 right-5 font-heading text-4xl font-extrabold text-slate-100" aria-hidden="true">
            {i + 1}
          </span>
          <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Icono className="size-6" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg text-slate-900">{titulo}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{texto}</p>
        </li>
      ))}
    </ol>
  );
}
