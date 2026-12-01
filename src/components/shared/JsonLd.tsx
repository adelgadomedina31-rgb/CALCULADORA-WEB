/**
 * Datos estructurados (schema.org) para Google.
 * Se escapa "<" para que el JSON no pueda cerrar la etiqueta <script>.
 */
export function JsonLd({ datos }: { datos: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
