import type { Guia } from "@/types";

// Guías de EJEMPLO (Etapa 1). El contenido real se escribe en la Etapa 3.
export const GUIAS: Guia[] = [
  {
    slug: "como-calcular-gratificacion-diciembre",
    titulo: "Cómo calcular tu gratificación de diciembre paso a paso",
    resumen: "Aprende qué ingresos se consideran, cómo contar los meses y cuándo te deben pagar.",
    categoria: "gratificacion",
    fechaPublicacion: "2026-11-20",
    minutosLectura: 6,
    calculadoraRelacionada: "gratificacion",
    contenido: `La gratificación de diciembre es uno de los beneficios más esperados del año. En esta guía te explicamos, con un lenguaje simple, cómo calcularla.

## ¿Quiénes tienen derecho?

Todos los trabajadores del régimen general y de la pequeña empresa que hayan trabajado **al menos un mes completo** en el semestre de julio a diciembre.

- Régimen general: una remuneración completa.
- Pequeña empresa: media remuneración.
- Microempresa: no corresponde.

## ¿Qué ingresos se consideran?

Se suma tu **sueldo básico**, la **asignación familiar** (si tienes hijos) y el promedio de ingresos regulares como horas extras o comisiones.

## Fórmula paso a paso

1. Suma tu remuneración computable.
2. Divídela entre 6.
3. Multiplícala por los meses completos trabajados.
4. Agrega la bonificación extraordinaria.

> Texto de ejemplo: el contenido definitivo de esta guía se publicará en la Etapa 3.

## ¿Cuándo te deben pagar?

El plazo máximo es el **15 de diciembre**. Si no te pagan, puedes presentar una denuncia ante SUNAFIL.`,
  },
  {
    slug: "cts-mayo-noviembre-guia",
    titulo: "CTS: qué es, cuánto te depositan y cuándo",
    resumen: "Todo lo que necesitas saber sobre la Compensación por Tiempo de Servicios.",
    categoria: "cts",
    fechaPublicacion: "2026-11-10",
    minutosLectura: 5,
    calculadoraRelacionada: "cts",
    contenido: `La CTS es un beneficio que funciona como un seguro de desempleo. Tu empleador la deposita dos veces al año en una cuenta a tu nombre.

## Fechas de depósito

- **15 de mayo:** periodo de noviembre a abril.
- **15 de noviembre:** periodo de mayo a octubre.

## ¿Cómo se calcula?

Se suma tu remuneración y 1/6 de la última gratificación. Luego se divide entre 12 y se multiplica por los meses trabajados.

## ¿Quiénes tienen derecho?

Los trabajadores con una jornada mínima de 4 horas diarias, del régimen general y de la pequeña empresa.

> Texto de ejemplo: el contenido definitivo de esta guía se publicará en la Etapa 3.`,
  },
  {
    slug: "liquidacion-beneficios-sociales",
    titulo: "Liquidación de beneficios sociales: qué te deben pagar al salir",
    resumen: "Conoce cada concepto de tu liquidación si renuncias o te despiden.",
    categoria: "liquidacion",
    fechaPublicacion: "2026-11-01",
    minutosLectura: 7,
    calculadoraRelacionada: "liquidacion",
    contenido: `Cuando termina tu relación laboral, tu empleador debe pagarte una liquidación con todos los beneficios pendientes.

## Conceptos que incluye

- CTS trunca.
- Gratificación trunca y su bonificación.
- Vacaciones truncas.
- Vacaciones no gozadas.
- Indemnización (solo por despido arbitrario).

## Plazo de pago

El pago debe hacerse dentro de las **48 horas** siguientes al cese.

## ¿Qué hago si no me pagan?

Puedes acudir al Ministerio de Trabajo o a SUNAFIL para presentar tu reclamo.

> Texto de ejemplo: el contenido definitivo de esta guía se publicará en la Etapa 3.`,
  },
];

export const CATEGORIAS_GUIA: Record<Guia["categoria"], { etiqueta: string; clase: string }> = {
  gratificacion: { etiqueta: "Gratificación", clase: "bg-emerald-50 text-emerald-700" },
  cts: { etiqueta: "CTS", clase: "bg-sky-50 text-sky-700" },
  liquidacion: { etiqueta: "Liquidación", clase: "bg-violet-50 text-violet-700" },
  impuestos: { etiqueta: "Impuestos", clase: "bg-rose-50 text-rose-700" },
  derechos: { etiqueta: "Derechos", clase: "bg-amber-50 text-amber-800" },
};

export function obtenerGuia(slug: string): Guia | undefined {
  return GUIAS.find((g) => g.slug === slug);
}
