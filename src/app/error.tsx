"use client";

import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <TriangleAlert className="mx-auto size-10 text-amber-500" aria-hidden="true" />
      <h1 className="mt-4 text-2xl">Algo salió mal</h1>
      <p className="mt-2 text-slate-600">Tuvimos un problema al mostrar esta página. Inténtalo de nuevo.</p>
      <Button className="mt-6" onClick={reset}>
        Reintentar
      </Button>
    </Container>
  );
}
