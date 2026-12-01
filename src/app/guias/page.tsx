import { GuideCard } from "@/components/content/GuideCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GUIAS } from "@/lib/contenido/guias";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Guías laborales",
  descripcion: "Guías simples sobre gratificación, CTS, liquidación e impuestos para trabajadores en Perú.",
  ruta: "/guias",
});

export default function GuiasPage() {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: "Guías" }]} rutaActual="/guias" />
      <SectionTitle
        as="h1"
        titulo="Guías laborales"
        subtitulo="Aprende cómo se calculan tus beneficios, explicado en lenguaje simple."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIAS.map((g) => (
          <li key={g.slug}>
            <GuideCard guia={g} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
