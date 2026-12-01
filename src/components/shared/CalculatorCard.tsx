import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CalculadoraMeta } from "@/types";
import { IconBadge } from "./IconBadge";

export function CalculatorCard({ calc }: { calc: CalculadoraMeta }) {
  const contenido = (
    <>
      <div className="flex items-start justify-between gap-3">
        <IconBadge icono={calc.icono} color={calc.color} />
        {calc.disponible ? (
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        ) : (
          <Badge variant="accent">Próximamente</Badge>
        )}
      </div>
      <h3 className="mt-4 text-lg text-slate-900">{calc.tituloCorto}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{calc.descripcion}</p>
    </>
  );

  const clase =
    "group flex h-full flex-col rounded-lg border bg-card p-5 shadow-sm transition-all duration-200";

  if (!calc.disponible) {
    return (
      <div className={cn(clase, "opacity-70")} aria-disabled="true">
        {contenido}
      </div>
    );
  }

  return (
    <Link
      href={`/${calc.slug}`}
      className={cn(clase, "hover:-translate-y-1 hover:border-primary/30 hover:shadow-md")}
    >
      {contenido}
    </Link>
  );
}
