import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Timeline } from "@/components/content/Timeline";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calendario laboral 2026: fechas de pago",
  descripcion: "Fechas límite de CTS, gratificaciones y declaración anual de renta en Perú.",
  ruta: "/calendario",
});

export default function CalendarioPage() {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: "Calendario" }]} rutaActual="/calendario" />
      <SectionTitle
        as="h1"
        titulo="Calendario laboral"
        subtitulo="Las fechas clave del año para tus beneficios laborales."
      />
      <Timeline />
    </Container>
  );
}
