import { CalculatorFilter } from "@/components/calculadora/CalculatorFilter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { JsonLd } from "@/components/shared/JsonLd";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { schemaListaCalculadoras } from "@/lib/schema";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadoras laborales gratis 2026 para Perú",
  descripcion: "Todas las calculadoras laborales gratis para Perú: gratificación, CTS, liquidación de beneficios sociales, sueldo neto con AFP u ONP y renta de 5ta categoría.",
  ruta: "/calculadoras",
});

export default function CalculadorasPage() {
  return (
    <Container className="py-8 sm:py-12">
      <JsonLd datos={schemaListaCalculadoras(CALCULADORAS_DISPONIBLES)} />
      <Breadcrumbs items={[{ etiqueta: "Calculadoras" }]} rutaActual="/calculadoras" />
      <SectionTitle
        as="h1"
        titulo="Calculadoras laborales"
        subtitulo="Elige una calculadora, ingresa tus datos y conoce tu resultado al instante."
      />
      <CalculatorFilter />
    </Container>
  );
}
