import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { ACTUALIZADO_AL } from "@/lib/parametros/parametros";
import { formatearFecha } from "@/lib/format";

export function LegalPage({
  titulo,
  ruta,
  secciones,
}: {
  titulo: string;
  ruta: string;
  secciones: { titulo: string; texto: string }[];
}) {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: titulo }]} rutaActual={ruta} />
      <article className="max-w-[70ch]">
        <h1 className="text-[1.75rem] sm:text-4xl">{titulo}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última actualización: {formatearFecha(ACTUALIZADO_AL)}</p>
        <p className="mt-6 rounded-lg border border-advertencia-borde bg-advertencia p-4 text-sm text-advertencia-texto">
          Texto base de ejemplo. Debe ser revisado por un profesional antes de publicar la web.
        </p>
        <div className="prose-guia mt-4">
          {secciones.map((s) => (
            <section key={s.titulo}>
              <h2>{s.titulo}</h2>
              <p>{s.texto}</p>
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}
