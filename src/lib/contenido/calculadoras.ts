import type { CalculadoraMeta } from "@/types";

export const CALCULADORAS: CalculadoraMeta[] = [
  {
    slug: "gratificacion",
    titulo: "Calculadora de gratificación",
    tituloCorto: "Gratificación",
    descripcion: "Calcula tu gratificación de julio o diciembre con la bonificación extraordinaria.",
    icono: "Gift",
    color: "emerald",
    fase: 1,
    disponible: true,
    palabrasClave: ["gratificación", "julio", "diciembre", "bonificación", "aguinaldo"],
    categoria: "beneficios",
  },
  {
    slug: "cts",
    titulo: "Calculadora de CTS",
    tituloCorto: "CTS",
    descripcion: "Conoce cuánto te deben depositar de CTS en mayo o noviembre.",
    icono: "PiggyBank",
    color: "sky",
    fase: 1,
    disponible: true,
    palabrasClave: ["cts", "compensación", "tiempo de servicios", "mayo", "noviembre", "depósito"],
    categoria: "beneficios",
  },
  {
    slug: "liquidacion",
    titulo: "Calculadora de liquidación",
    tituloCorto: "Liquidación",
    descripcion: "Estima tus beneficios sociales al renunciar o ser despedido.",
    icono: "FileText",
    color: "violet",
    fase: 1,
    disponible: true,
    palabrasClave: ["liquidación", "beneficios sociales", "renuncia", "despido", "vacaciones truncas"],
    categoria: "cese",
  },
  {
    slug: "sueldo-neto",
    titulo: "Calculadora de sueldo neto",
    tituloCorto: "Sueldo neto",
    descripcion: "Descubre cuánto recibes realmente después de AFP u ONP y renta.",
    icono: "Wallet",
    color: "amber",
    fase: 1,
    disponible: true,
    palabrasClave: ["sueldo neto", "sueldo líquido", "afp", "onp", "descuentos", "bruto"],
    categoria: "impuestos",
  },
  {
    slug: "renta-quinta",
    titulo: "Calculadora de renta de 5ta categoría",
    tituloCorto: "Renta de 5ta",
    descripcion: "Calcula la retención mensual de impuesto a la renta de tu sueldo.",
    icono: "Receipt",
    color: "rose",
    fase: 1,
    disponible: true,
    palabrasClave: ["renta", "quinta categoría", "impuesto", "sunat", "retención"],
    categoria: "impuestos",
  },
  {
    slug: "vacaciones",
    titulo: "Calculadora de vacaciones",
    tituloCorto: "Vacaciones",
    descripcion: "Calcula tus vacaciones truncas, no gozadas y la indemnización vacacional.",
    icono: "Sun",
    color: "sky",
    fase: 2,
    disponible: false,
    palabrasClave: ["vacaciones", "truncas", "no gozadas"],
    categoria: "beneficios",
  },
  {
    slug: "utilidades",
    titulo: "Calculadora de utilidades",
    tituloCorto: "Utilidades",
    descripcion: "Estima tu participación en las utilidades de la empresa.",
    icono: "TrendingUp",
    color: "emerald",
    fase: 2,
    disponible: false,
    palabrasClave: ["utilidades", "participación"],
    categoria: "beneficios",
  },
  {
    slug: "indemnizacion",
    titulo: "Calculadora de indemnización por despido",
    tituloCorto: "Indemnización",
    descripcion: "Calcula cuánto te corresponde por despido arbitrario.",
    icono: "Scale",
    color: "violet",
    fase: 2,
    disponible: false,
    palabrasClave: ["indemnización", "despido arbitrario"],
    categoria: "cese",
  },
];

export const CALCULADORAS_DISPONIBLES = CALCULADORAS.filter((c) => c.disponible);

export function obtenerCalculadora(slug: string): CalculadoraMeta {
  const calc = CALCULADORAS.find((c) => c.slug === slug);
  if (!calc) throw new Error(`Calculadora no encontrada: ${slug}`);
  return calc;
}

export const CATEGORIAS = [
  { valor: "todas", etiqueta: "Todas" },
  { valor: "beneficios", etiqueta: "Beneficios" },
  { valor: "impuestos", etiqueta: "Impuestos" },
  { valor: "cese", etiqueta: "Cese" },
] as const;

/** Calculadoras relacionadas por slug. */
export const RELACIONADAS: Record<string, string[]> = {
  gratificacion: ["cts", "liquidacion", "sueldo-neto"],
  cts: ["gratificacion", "liquidacion", "sueldo-neto"],
  liquidacion: ["cts", "gratificacion", "renta-quinta"],
  "sueldo-neto": ["renta-quinta", "gratificacion", "cts"],
  "renta-quinta": ["sueldo-neto", "gratificacion", "liquidacion"],
};

/** Clases de color por calculadora (íconos y detalles). */
export const COLORES: Record<CalculadoraMeta["color"], { fondo: string; texto: string; borde: string; anillo: string }> = {
  emerald: { fondo: "bg-emerald-50", texto: "text-emerald-600", borde: "border-emerald-200", anillo: "group-hover:ring-emerald-200" },
  sky: { fondo: "bg-sky-50", texto: "text-sky-600", borde: "border-sky-200", anillo: "group-hover:ring-sky-200" },
  amber: { fondo: "bg-amber-50", texto: "text-amber-600", borde: "border-amber-200", anillo: "group-hover:ring-amber-200" },
  violet: { fondo: "bg-violet-50", texto: "text-violet-600", borde: "border-violet-200", anillo: "group-hover:ring-violet-200" },
  rose: { fondo: "bg-rose-50", texto: "text-rose-600", borde: "border-rose-200", anillo: "group-hover:ring-rose-200" },
};
