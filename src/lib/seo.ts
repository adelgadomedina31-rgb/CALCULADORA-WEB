import type { Metadata } from "next";

export const SITIO = {
  nombre: "ARVI",
  // Nombre temporal. Cambia aquí el nombre y el dominio cuando estén definidos.
  descripcion:
    "Calculadoras laborales gratuitas para Perú: gratificación, CTS, liquidación, sueldo neto y renta de 5ta. Actualizado a 2026.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  lema: "Tus beneficios laborales, claros y al instante.",
  whatsapp: "51900000000", // TODO: número de WhatsApp de Arnold
  correo: "contacto@ejemplo.pe", // TODO: correo definitivo
};

export function crearMetadata({
  titulo,
  descripcion,
  ruta,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
}): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: `${titulo} | ${SITIO.nombre}`,
      description: descripcion,
      url: ruta,
      siteName: SITIO.nombre,
      locale: "es_PE",
      type: "website",
    },
  };
}
