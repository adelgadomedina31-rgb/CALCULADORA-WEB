import { cn } from "@/lib/utils";

export function SectionTitle({
  titulo,
  subtitulo,
  etiqueta,
  alineacion = "izquierda",
  as: Tag = "h2",
  className,
  children,
}: {
  titulo: string;
  subtitulo?: string;
  etiqueta?: string;
  alineacion?: "izquierda" | "centro";
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        alineacion === "centro" && "items-center text-center sm:flex-col sm:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", alineacion === "centro" && "mx-auto")}>
        {etiqueta && (
          <p className="mb-2 text-sm font-semibold tracking-wide text-primary uppercase">
            {etiqueta}
          </p>
        )}
        <Tag className={cn(Tag === "h1" ? "text-[1.85rem] sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl")}>
          {titulo}
        </Tag>
        {subtitulo && <p className="mt-3 text-base text-muted-foreground sm:text-lg">{subtitulo}</p>}
      </div>
      {children}
    </div>
  );
}
