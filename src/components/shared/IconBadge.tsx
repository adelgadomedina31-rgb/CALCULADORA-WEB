import type { CalculadoraMeta } from "@/types";
import { COLORES } from "@/lib/contenido/calculadoras";
import { CalcIcon } from "./CalcIcon";
import { cn } from "@/lib/utils";

export function IconBadge({
  icono,
  color,
  tamano = "md",
  className,
}: {
  icono: string;
  color: CalculadoraMeta["color"];
  tamano?: "sm" | "md" | "lg";
  className?: string;
}) {
  const c = COLORES[color];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5",
        c.fondo,
        c.texto,
        tamano === "sm" && "size-9 [&>svg]:size-[18px]",
        tamano === "md" && "size-11 [&>svg]:size-5",
        tamano === "lg" && "size-14 [&>svg]:size-7",
        className
      )}
    >
      <CalcIcon nombre={icono} />
    </span>
  );
}
