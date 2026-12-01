import { CalculatorFilter } from "@/components/calculadora/CalculatorFilter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Todas las calculadoras laborales",
  descripcion: "Calculadoras gratuitas de gratificación, CTS, liquidación, sueldo neto y renta de 5ta categoría para Perú.",
  ruta: "/calculadoras",
});

export default function CalculadorasPage() {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: "Calculadoras" }]} />
      <SectionTitle
        as="h1"
        titulo="Calculadoras laborales"
        subtitulo="Elige una calculadora, ingresa tus datos y conoce tu resultado al instante."
      />
      <CalculatorFilter />
    </Container>
  );
}
