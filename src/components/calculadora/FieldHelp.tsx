"use client";

import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/** Ícono (i) con una explicación ampliada del campo. Funciona con toque y teclado. */
export function FieldHelp({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary"
          aria-label={`Más información sobre ${titulo}`}
        >
          <Info className="size-4" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" className="text-sm leading-relaxed text-slate-600">
        <p className="mb-1 font-semibold text-slate-900">{titulo}</p>
        {children}
      </PopoverContent>
    </Popover>
  );
}
