import Link from "next/link";
import { Compass } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { CalculatorSearch } from "@/components/shared/CalculatorSearch";
import { IconBadge } from "@/components/shared/IconBadge";
import { Button } from "@/components/ui/button";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <Compass className="size-8" aria-hidden="true" />
        </span>
        <p className="mt-6 font-heading text-6xl font-extrabold text-slate-200">404</p>
        <h1 className="mt-2 text-3xl">Ups, no encontramos esta página</h1>
        <p className="mt-3 text-slate-600">
          Puede que el enlace haya cambiado. Busca lo que necesitas o elige una calculadora.
        </p>
        <CalculatorSearch className="mt-8 text-left" />
      </div>
      <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CALCULADORAS_DISPONIBLES.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/${c.slug}`}
              className="flex items-center gap-3 rounded-lg border bg-card p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <IconBadge icono={c.icono} color={c.color} tamano="sm" />
              <span className="font-semibold">{c.tituloCorto}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </Container>
  );
}
