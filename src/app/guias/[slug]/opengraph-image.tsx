import { CATEGORIAS_GUIA, GUIAS, obtenerGuia } from "@/lib/contenido/guias";
import { imagenOg, OG_TAMANO, OG_TIPO } from "@/lib/og";

export const alt = "Guía laboral";
export const size = OG_TAMANO;
export const contentType = OG_TIPO;

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guia = obtenerGuia(slug);
  return imagenOg({
    titulo: guia?.titulo ?? "Guías laborales",
    subtitulo: guia ? `Guía de ${guia.minutosLectura} minutos · ${CATEGORIAS_GUIA[guia.categoria].etiqueta}` : "",
    etiqueta: "Guía",
  });
}
