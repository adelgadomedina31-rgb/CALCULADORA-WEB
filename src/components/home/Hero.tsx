import Link from "next/link";
import { ArrowRight, BadgeCheck, Gift } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { CalculatorSearch } from "@/components/shared/CalculatorSearch";
import { Button } from "@/components/ui/button";
import { PARAMETROS } from "@/lib/parametros/parametros";

export function Hero() {
  return (
    // z-10: la lista del buscador debe quedar por encima de "Valores vigentes".
    // El recorte (overflow-hidden) va solo en el fondo decorativo, para no cortar la lista.
    <section className="relative z-10">
      {/* Fondo con degradado suave y formas decorativas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-background" />
        <div className="absolute -top-32 -right-24 size-[28rem] rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute top-40 -left-32 size-80 rounded-full bg-amber-100/60 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(15_23_42/0.06)_1px,transparent_0)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <Container className="pt-12 pb-14 sm:pt-20 sm:pb-20 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-sm font-semibold text-emerald-700 shadow-sm">
            <BadgeCheck className="size-4" aria-hidden="true" />
            Gratis y actualizado a {PARAMETROS.anio}
          </span>
          <h1 className="text-[2rem] leading-[1.1] text-slate-900 sm:text-5xl lg:text-[3.4rem]">
            Calcula tus beneficios laborales{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              en segundos
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
            Gratificación, CTS, liquidación y más. Gratis y actualizado a {PARAMETROS.anio}.
          </p>

          <CalculatorSearch className="mx-auto mt-8 max-w-xl text-left" />

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/gratificacion">
                <Gift aria-hidden="true" />
                Calcular gratificación
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/calculadoras">
                Ver todas
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
