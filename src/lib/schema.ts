// Datos estructurados de schema.org para que Google entienda cada página.
import { formatearFecha } from "@/lib/format";
import { ACTUALIZADO_AL } from "@/lib/parametros/parametros";
import type { CalculadoraMeta, Guia, PreguntaFrecuente } from "@/types";
import { SITIO, urlAbsoluta } from "./seo";

const ID_ORG = `${SITIO.url}/#organizacion`;
const ID_WEB = `${SITIO.url}/#sitio`;

export function schemaOrganizacion() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ID_ORG,
    name: SITIO.nombre,
    url: SITIO.url,
    logo: urlAbsoluta("/logo.png"),
    areaServed: { "@type": "Country", name: "Perú" },
  };
}

export function schemaSitio() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID_WEB,
    name: SITIO.nombreLargo,
    alternateName: SITIO.nombre,
    url: SITIO.url,
    inLanguage: SITIO.idioma,
    publisher: { "@id": ID_ORG },
  };
}

export function schemaMigas(items: { etiqueta: string; ruta: string }[]) {
  const todos = [{ etiqueta: "Inicio", ruta: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: todos.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.etiqueta,
      item: urlAbsoluta(it.ruta),
    })),
  };
}

export function schemaPreguntas(preguntas: PreguntaFrecuente[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };
}

export function schemaCalculadora(calc: CalculadoraMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.titulo,
    description: calc.descripcion,
    url: urlAbsoluta(`/${calc.slug}`),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Cualquiera (navegador web)",
    inLanguage: SITIO.idioma,
    isAccessibleForFree: true,
    dateModified: ACTUALIZADO_AL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "PEN" },
    publisher: { "@id": ID_ORG },
  };
}

export function schemaArticulo(guia: Guia) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guia.titulo,
    description: guia.resumen,
    url: urlAbsoluta(`/guias/${guia.slug}`),
    image: urlAbsoluta(`/guias/${guia.slug}/opengraph-image`),
    datePublished: guia.fechaPublicacion,
    dateModified: guia.fechaActualizacion ?? guia.fechaPublicacion,
    inLanguage: SITIO.idioma,
    author: { "@type": "Organization", "@id": ID_ORG, name: SITIO.nombre, url: SITIO.url },
    publisher: {
      "@type": "Organization",
      "@id": ID_ORG,
      name: SITIO.nombre,
      url: SITIO.url,
      logo: { "@type": "ImageObject", url: urlAbsoluta("/logo.png") },
    },
    mainEntityOfPage: urlAbsoluta(`/guias/${guia.slug}`),
  };
}

export function schemaListaCalculadoras(calcs: CalculadoraMeta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Calculadoras laborales",
    itemListElement: calcs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.titulo,
      url: urlAbsoluta(`/${c.slug}`),
    })),
  };
}

/** Texto de frescura: 'Actualizado al 26/11/2026'. */
export const TEXTO_ACTUALIZADO = `Actualizado al ${formatearFecha(ACTUALIZADO_AL)}`;
