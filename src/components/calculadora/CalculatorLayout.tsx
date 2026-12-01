import { CalendarCheck } from "lucide-react";

import { FaqAccordion } from "@/components/content/FaqAccordion";
import { GuideCard } from "@/components/content/GuideCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { AdSlot } from "@/components/shared/AdSlot";
import { IconBadge } from "@/components/shared/IconBadge";
import { Badge } from "@/components/ui/badge";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { EXPLICACIONES } from "@/lib/contenido/explicaciones";
import { faqsDe } from "@/lib/contenido/faqs";
import { guiasDeCalculadora } from "@/lib/contenido/guias";
import { JsonLd } from "@/components/shared/JsonLd";
import { schemaCalculadora, schemaPreguntas, TEXTO_ACTUALIZADO } from "@/lib/schema";
import { PARAMETROS } from "@/lib/parametros/parametros";
import { CalculatorTabs } from "./CalculatorTabs";
import { ComoSeCalcula } from "./ComoSeCalcula";
import { LegalNotice } from "./LegalNotice";
import { RelatedCalculators } from "./RelatedCalculators";

/** Estructura común de todas las calculadoras (sección 7.3). */
export function CalculatorLayout({ slug, children }: { slug: string; children: React.ReactNode }) {
  const calc = obtenerCalculadora(slug);
  const guias = guiasDeCalculadora(slug);
  const preguntas = faqsDe(slug);

  return (
    <>
      <JsonLd datos={[schemaCalculadora(calc), schemaPreguntas(preguntas)]} />
      <div className="border-b bg-gradient-to-b from-white to-background">
        <Container className="pt-6 pb-8 sm:pt-8">
          <Breadcrumbs
            items={[{ etiqueta: "Calculadoras", href: "/calculadoras" }, { etiqueta: calc.tituloCorto }]}
            rutaActual={`/${slug}`}
          />
          <div className="flex items-start gap-4">
            <IconBadge icono={calc.icono} color={calc.color} tamano="lg" className="hidden sm:inline-flex" />
            <div>
              <Badge className="mb-2">
                <CalendarCheck aria-hidden="true" />
                Actualizado {PARAMETROS.anio}
              </Badge>
              <span className="sr-only">{TEXTO_ACTUALIZADO}</span>
              <h1 className="text-[1.75rem] text-slate-900 sm:text-4xl">{calc.titulo}</h1>
              <p className="mt-2 max-w-2xl text-base text-slate-600 sm:text-lg">{calc.descripcion}</p>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-6 sm:py-8">
        <CalculatorTabs
          calcular={children}
          comoSeCalcula={<ComoSeCalcula explicacion={EXPLICACIONES[slug]} />}
          preguntas={
            <div className="max-w-3xl">
              <FaqAccordion preguntas={preguntas} />
            </div>
          }
        />
      </Container>

      <Container className="grid gap-10 pt-4 pb-16 sm:pb-24">
        <LegalNotice />
        <AdSlot />
        <RelatedCalculators slug={slug} />
        {guias.length > 0 && (
          <section aria-labelledby="guia-relacionada">
            <h2 id="guia-relacionada" className="mb-4 text-xl">
              {guias.length === 1 ? "Guía relacionada" : "Guías relacionadas"}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guias.map((g) => (
                <li key={g.slug}>
                  <GuideCard guia={g} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}
