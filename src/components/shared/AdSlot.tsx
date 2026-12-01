import { cn } from "@/lib/utils";

/** Espacio reservado para anuncios. En la Etapa 1 se muestra vacío. */
export function AdSlot({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Espacio publicitario"
      className={cn(
        "flex min-h-24 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 text-xs font-medium tracking-wide text-slate-400 uppercase",
        className
      )}
    >
      Espacio para anuncio
    </aside>
  );
}
