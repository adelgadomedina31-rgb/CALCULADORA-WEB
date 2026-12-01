import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqAccordion } from "@/components/content/FaqAccordion";
import { GuideCard } from "@/components/content/GuideCard";
import { CalculatorGrid } from "@/components/home/CalculatorGrid";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ParametersStrip } from "@/components/home/ParametersStrip";
import { UpcomingDates } from "@/components/home/UpcomingDates";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Button } from "@/components/ui/button";
import { CALCULADORAS } from "@/lib/contenido/calculadoras";
import { faqsDe } from "@/lib/contenido/faqs";
import { GUIAS } from "@/lib/contenido/guias";
import { JsonLd } from "@/components/shared/JsonLd";
import { schemaOrganizacion, schemaPreguntas, schemaSitio } from "@/lib/schema";
import { crearMetadata, SITIO } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: `Calculadora de gratificación, CTS y liquidación Perú 2026 | ${SITIO.nombre}`,
  descripcion: SITIO.descripcion,
  ruta: "/",
  tituloAbsoluto: true,
  palabrasClave: [
    "calculadora laboral Perú",
    "calcular gratificación 2026",
    "calcular CTS",
    "liquidación de beneficios sociales",
    "sueldo neto Perú",
    "renta de quinta categoría",
  ],
});

export default function InicioPage() {
  return (
    <>
      <JsonLd datos={[schemaOrganizacion(), schemaSitio(), schemaPreguntas(faqsDe("general"))]} />
      <Hero />
      <ParametersStrip />

      <Container as="section" className="py-16 sm:py-24">
        <SectionTitle
          etiqueta="Calculadoras"
          titulo="Elige qué quieres calcular"
          subtitulo="Resultados al instante, con el detalle de cada concepto."
        >
          <Button asChild variant="outline">
            <Link href="/calculadoras">
              Ver todas
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </SectionTitle>
        <CalculatorGrid calculadoras={CALCULADORAS} />
      </Container>

      <section className="border-y bg-white py-16 sm:py-24">
        <Container>
          <SectionTitle etiqueta="Calendario" titulo="Próximas fechas de pago" subtitulo="Que no se te pase ningún pago.">
            <Button asChild variant="outline">
              <Link href="/calendario">
                Ver calendario
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </SectionTitle>
          <UpcomingDates />
        </Container>
      </section>

      <Container as="section" className="py-16 sm:py-24">
        <SectionTitle etiqueta="Así de fácil" titulo="Cómo funciona" alineacion="centro" />
        <HowItWorks />
      </Container>

      <section className="border-y bg-white py-16 sm:py-24">
        <Container>
          <SectionTitle etiqueta="Aprende" titulo="Guías destacadas" subtitulo="Explicaciones simples sobre tus derechos laborales.">
            <Button asChild variant="outline">
              <Link href="/guias">
                Ver guías
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </SectionTitle>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUIAS.slice(0, 3).map((g) => (
              <li key={g.slug}>
                <GuideCard guia={g} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container as="section" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionTitle etiqueta="Dudas" titulo="Preguntas frecuentes" alineacion="centro" />
          <FaqAccordion preguntas={faqsDe("general")} />
        </div>
      </Container>
    </>
  );
}
