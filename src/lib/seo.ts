import type { Metadata } from "next";

/**
 * Dirección pública del sitio, sin "/" al final.
 * 1) NEXT_PUBLIC_SITE_URL si la defines en Vercel (Settings → Environment Variables).
 * 2) Si no, el dominio de producción que Vercel entrega al compilar
 *    (cuando conectes tu dominio propio, Vercel usa ese automáticamente).
 * 3) En tu computadora: http://localhost:3000
 */
function urlDelSitio(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL;
  if (propia) return propia.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITIO = {
  // Nombre temporal. Cambia aquí el nombre cuando esté definido.
  nombre: "ARVI",
  nombreLargo: "ARVI · Calculadoras laborales Perú",
  descripcion:
    "Calculadoras laborales gratis para Perú 2026: gratificación, CTS, liquidación de beneficios sociales, sueldo neto y renta de 5ta. Resultados al instante con la RMV y UIT vigentes.",
  url: urlDelSitio(),
  lema: "Tus beneficios laborales, claros y al instante.",
  whatsapp: "51900000000", // TODO: número de WhatsApp de Arnold
  correo: "contacto@ejemplo.pe", // TODO: correo definitivo
  pais: "PE",
  idioma: "es-PE",
};

/** URL absoluta a partir de una ruta ('/cts' → 'https://.../cts'). */
export function urlAbsoluta(ruta: string): string {
  return `${SITIO.url}${ruta === "/" ? "" : ruta}`;
}

export function crearMetadata({
  titulo,
  descripcion,
  ruta,
  tipo = "website",
  palabrasClave,
  publicado,
  modificado,
  tituloAbsoluto = false,
  imagenPropia = false,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  tipo?: "website" | "article";
  palabrasClave?: string[];
  publicado?: string;
  modificado?: string;
  /** true: no agrega " | ARVI" al final del título. */
  tituloAbsoluto?: boolean;
  /** true: la página tiene su propio opengraph-image.tsx en su carpeta. */
  imagenPropia?: boolean;
}): Metadata {
  const imagen = imagenPropia && ruta !== "/" ? `${ruta}/opengraph-image` : "/opengraph-image";
  const tituloCompleto = tituloAbsoluto ? titulo : `${titulo} | ${SITIO.nombre}`;
  return {
    title: tituloAbsoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    keywords: palabrasClave,
    alternates: { canonical: ruta },
    openGraph: {
      title: tituloCompleto,
      description: descripcion,
      url: ruta,
      siteName: SITIO.nombre,
      locale: "es_PE",
      type: tipo,
      images: [{ url: imagen, width: 1200, height: 630, alt: tituloCompleto }],
      ...(tipo === "article" && publicado
        ? { publishedTime: publicado, modifiedTime: modificado ?? publicado }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: tituloCompleto,
      description: descripcion,
      images: [imagen],
    },
  };
}
