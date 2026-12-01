import { ANIOS } from "@/lib/schemas/comunes";
import { nombreMes } from "@/lib/format";

export const OPCIONES_ANIO = ANIOS.map((a) => ({ valor: a, etiqueta: a }));
export const OPCIONES_SEGURO = [
  { valor: "essalud" as const, etiqueta: "EsSalud" },
  { valor: "eps" as const, etiqueta: "EPS" },
];
export const OPCIONES_MES = Array.from({ length: 12 }, (_, i) => ({
  valor: String(i + 1),
  etiqueta: nombreMes(i + 1).charAt(0).toUpperCase() + nombreMes(i + 1).slice(1),
}));
