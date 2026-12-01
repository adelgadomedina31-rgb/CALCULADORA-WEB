import type { MetadataRoute } from "next";
import { SITIO, urlAbsoluta } from "@/lib/seo";

/** /robots.txt: permite a Google leer todo y le indica dónde está el sitemap. */
export default function robots(): MetadataRoute.Robots {
  // Las vistas previas de Vercel (ramas) no deben aparecer en Google.
  const esPreview = process.env.VERCEL_ENV === "preview";
  return {
    rules: esPreview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    sitemap: urlAbsoluta("/sitemap.xml"),
    host: SITIO.url,
  };
}
