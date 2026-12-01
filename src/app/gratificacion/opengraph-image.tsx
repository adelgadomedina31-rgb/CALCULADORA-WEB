import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { imagenOg, OG_TAMANO, OG_TIPO } from "@/lib/og";

const calc = obtenerCalculadora("gratificacion");

export const alt = calc.titulo;
export const size = OG_TAMANO;
export const contentType = OG_TIPO;

export default function Image() {
  return imagenOg({
    titulo: calc.titulo,
    subtitulo: calc.descripcion,
    etiqueta: "Calculadora gratis",
    color: calc.color,
  });
}
