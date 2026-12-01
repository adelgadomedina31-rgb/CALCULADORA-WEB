import type { MetadataRoute } from "next";

import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { GUIAS } from "@/lib/contenido/guias";
import { ACTUALIZADO_AL } from "@/lib/parametros/parametros";
import { urlAbsoluta } from "@/lib/seo";

/** /sitemap.xml: lista de páginas para Google. */
export default function sitemap(): MetadataRoute.Sitemap {
  const fijas: { ruta: string; prioridad: number; frecuencia: "weekly" | "monthly" | "yearly" }[] = [
    { ruta: "/", prioridad: 1, frecuencia: "weekly" },
    { ruta: "/calculadoras", prioridad: 0.9, frecuencia: "monthly" },
    { ruta: "/guias", prioridad: 0.8, frecuencia: "weekly" },
    { ruta: "/calendario", prioridad: 0.7, frecuencia: "monthly" },
    { ruta: "/parametros", prioridad: 0.7, frecuencia: "monthly" },
    { ruta: "/contacto", prioridad: 0.3, frecuencia: "yearly" },
    { ruta: "/terminos", prioridad: 0.1, frecuencia: "yearly" },
    { ruta: "/privacidad", prioridad: 0.1, frecuencia: "yearly" },
    { ruta: "/aviso-legal", prioridad: 0.1, frecuencia: "yearly" },
  ];

  return [
    ...fijas.map((p) => ({
      url: urlAbsoluta(p.ruta),
      lastModified: ACTUALIZADO_AL,
      changeFrequency: p.frecuencia,
      priority: p.prioridad,
    })),
    ...CALCULADORAS_DISPONIBLES.map((c) => ({
      url: urlAbsoluta(`/${c.slug}`),
      lastModified: ACTUALIZADO_AL,
      changeFrequency: "monthly" as const,
      priority: 0.95,
    })),
    ...GUIAS.map((g) => ({
      url: urlAbsoluta(`/guias/${g.slug}`),
      lastModified: g.fechaActualizacion ?? g.fechaPublicacion,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
