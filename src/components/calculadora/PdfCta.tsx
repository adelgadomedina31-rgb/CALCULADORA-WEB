"use client";

import { FileDown, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/** Botón "Descargar reporte detallado". En la Etapa 1 abre un aviso "Próximamente". */
export function PdfCta() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="accent" size="lg" className="w-full">
          <FileDown aria-hidden="true" />
          Descargar reporte detallado
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <span className="mx-auto mb-2 inline-flex size-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 sm:mx-0">
            <Sparkles className="size-6" aria-hidden="true" />
          </span>
          <DialogTitle>Próximamente</DialogTitle>
          <DialogDescription>
            Muy pronto podrás descargar un reporte en PDF con el cálculo paso a paso y la base legal,
            listo para presentar o guardar.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Entendido</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
