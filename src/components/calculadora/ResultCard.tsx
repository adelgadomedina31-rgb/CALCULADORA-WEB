"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Ban, Copy, FlaskConical, Share2, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatearMonto } from "@/lib/format";
import { SITIO } from "@/lib/seo";
import type { ResultadoCalculo } from "@/types";
import { AnimatedAmount } from "./AnimatedAmount";
import { LegalNotice } from "./LegalNotice";
import { PdfCta } from "./PdfCta";
import { ResultBreakdown } from "./ResultBreakdown";
import { ResultEmpty } from "./ResultEmpty";

export type EstadoResultado =
  | { fase: "vacio" }
  | { fase: "calculando" }
  | { fase: "listo"; resultado: ResultadoCalculo }
  | { fase: "error"; mensaje: string };

function textoParaCompartir(titulo: string, r: ResultadoCalculo): string {
  const lineas = r.conceptos
    .filter((c) => c.tipo !== "informativo")
    .map((c) => `• ${c.etiqueta}: ${c.tipo === "descuento" ? "−" : ""}${formatearMonto(c.monto)}`);
  return [
    `${titulo} — ${r.etiquetaTotal}: ${formatearMonto(r.total)}`,
    ...lineas,
    r.esEjemplo ? "(Resultado de ejemplo)" : "",
    `Calculado en ${SITIO.nombre}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function Calculando() {
  return (
    <div className="grid gap-4 p-6" aria-label="Calculando">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-12 w-56" />
      <div className="grid gap-3 pt-2">
        <Skeleton className="h-9" />
        <Skeleton className="h-9" />
        <Skeleton className="h-9" />
      </div>
    </div>
  );
}

export function ResultCard({
  estado,
  titulo,
  extra,
}: {
  estado: EstadoResultado;
  titulo: string;
  extra?: (r: ResultadoCalculo) => React.ReactNode;
}) {
  const reducir = useReducedMotion();

  const copiar = async (r: ResultadoCalculo) => {
    try {
      await navigator.clipboard.writeText(textoParaCompartir(titulo, r));
      toast.success("Resultado copiado");
    } catch {
      toast.error("No se pudo copiar. Inténtalo otra vez.");
    }
  };

  const compartir = (r: ResultadoCalculo) => {
    const url = `https://wa.me/?text=${encodeURIComponent(textoParaCompartir(titulo, r))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm" aria-live="polite" aria-busy={estado.fase === "calculando"}>
      {estado.fase === "vacio" && <ResultEmpty />}
      {estado.fase === "calculando" && <Calculando />}
      {estado.fase === "error" && (
        <div role="alert" className="flex flex-col items-center gap-2 p-8 text-center">
          <TriangleAlert className="size-8 text-amber-500" aria-hidden="true" />
          <p className="font-semibold">Algo salió mal</p>
          <p className="text-sm text-muted-foreground">{estado.mensaje}</p>
        </div>
      )}
      {estado.fase === "listo" && (
        <motion.div
          initial={reducir ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {estado.resultado.noCorresponde ? (
            <div className="p-6">
              {estado.resultado.esEjemplo && (
                <Badge variant="accent" className="mb-4">
                  <FlaskConical aria-hidden="true" />
                  Resultado de ejemplo
                </Badge>
              )}
              <div className="flex flex-col items-center gap-3 rounded-lg bg-slate-50 p-6 text-center">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                  <Ban className="size-6" aria-hidden="true" />
                </span>
                <p className="font-heading text-lg font-bold">No corresponde</p>
                <p className="text-sm text-slate-600">{estado.resultado.noCorresponde}</p>
              </div>
              <LegalNotice compacto className="mt-5" />
            </div>
          ) : (
            <>
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-emerald-50">{estado.resultado.etiquetaTotal}</p>
                  {estado.resultado.esEjemplo && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-bold text-amber-950">
                      <FlaskConical className="size-3" aria-hidden="true" />
                      Resultado de ejemplo
                    </span>
                  )}
                </div>
                <AnimatedAmount
                  valor={estado.resultado.total}
                  className="mt-1 block font-heading text-[2.5rem] leading-tight font-bold tracking-tight tabular-nums sm:text-5xl"
                />
              </div>

              <div className="grid gap-5 p-5 sm:p-6">
                {estado.resultado.advertencias.length > 0 && (
                  <div className="rounded-lg border border-advertencia-borde bg-advertencia p-3.5 text-sm text-advertencia-texto">
                    <p className="mb-1 flex items-center gap-1.5 font-semibold">
                      <TriangleAlert className="size-4" aria-hidden="true" />
                      Ten en cuenta
                    </p>
                    <ul className="list-disc space-y-0.5 pl-5">
                      {estado.resultado.advertencias.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {extra?.(estado.resultado)}

                <ResultBreakdown conceptos={estado.resultado.conceptos} />

                {estado.resultado.pasos.length > 0 && (
                  <details className="group rounded-lg bg-slate-50 p-3.5 text-sm">
                    <summary className="cursor-pointer font-semibold text-slate-700 marker:text-primary">
                      Ver el cálculo paso a paso
                    </summary>
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-600">
                      {estado.resultado.pasos.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ol>
                    <p className="mt-2 text-xs text-muted-foreground">Base legal: {estado.resultado.baseLegal.join(" · ")}</p>
                  </details>
                )}

                <div className="grid gap-2">
                  <PdfCta />
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={() => copiar(estado.resultado)}>
                      <Copy aria-hidden="true" />
                      Copiar
                    </Button>
                    <Button variant="whatsapp" onClick={() => compartir(estado.resultado)}>
                      <Share2 aria-hidden="true" />
                      WhatsApp
                    </Button>
                  </div>
                </div>

                <LegalNotice compacto />
              </div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
