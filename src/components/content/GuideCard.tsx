import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { CATEGORIAS_GUIA } from "@/lib/contenido/guias";
import { formatearFecha } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Guia } from "@/types";

export function GuideCard({ guia }: { guia: Guia }) {
  const cat = CATEGORIAS_GUIA[guia.categoria];
  return (
    <Link
      href={`/guias/${guia.slug}`}
      className="group flex h-full flex-col rounded-lg border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", cat.clase)}>
          {cat.etiqueta}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3.5" aria-hidden="true" />
          {guia.minutosLectura} min
        </span>
      </div>
      <h3 className="text-lg leading-snug text-slate-900 group-hover:text-primary">{guia.titulo}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{guia.resumen}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{formatearFecha(guia.fechaPublicacion)}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-primary">
          Leer guía
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
