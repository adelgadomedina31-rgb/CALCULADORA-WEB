import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/seo";

/** Manifiesto: permite "Agregar a pantalla de inicio" en el celular. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITIO.nombreLargo,
    short_name: SITIO.nombre,
    description: SITIO.descripcion,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#059669",
    lang: SITIO.idioma,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
