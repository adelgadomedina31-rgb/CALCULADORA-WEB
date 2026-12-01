import { imagenOg, OG_TAMANO, OG_TIPO } from "@/lib/og";

export const alt = "Calculadoras laborales gratis para Perú";
export const size = OG_TAMANO;
export const contentType = OG_TIPO;

export default function Image() {
  return imagenOg({
    titulo: "Calcula tus beneficios laborales en segundos",
    subtitulo: "Gratificación, CTS, liquidación, sueldo neto y renta de 5ta.",
    etiqueta: "Calculadoras laborales",
  });
}
