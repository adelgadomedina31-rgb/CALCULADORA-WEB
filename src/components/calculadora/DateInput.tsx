"use client";

import { cn } from "@/lib/utils";

/**
 * Selector de fecha. Usa el calendario nativo del celular (más cómodo al tocar).
 * El valor interno es 'aaaa-mm-dd'; el navegador lo muestra como dd/mm/aaaa en es-PE.
 */
export function DateInput({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="date"
      lang="es-PE"
      className={cn(
        "flex h-11 w-full min-w-0 appearance-none rounded-md border border-input bg-card px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow]",
        "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/25",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  );
}
