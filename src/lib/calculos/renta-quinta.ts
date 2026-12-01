import { DEDUCCION_QUINTA, DIVISORES_QUINTA, PARAMETROS } from "@/lib/parametros/parametros";
import { formatearMonto, formatearPorcentaje, nombreMes } from "@/lib/format";
import type { EntradaRentaQuinta, ResultadoCalculo } from "@/types";
import { concepto, impuestoPorTramos, resultado } from "./comun";
import { redondear } from "./utils";

/** Texto de qué retenciones previas se restan en un mes. */
export function retencionesQueSeRestan(mes: number): string {
  const r = DIVISORES_QUINTA[mes];
  if (!r || r.restarHastaMes === 0) return "En enero, febrero y marzo no se restan retenciones previas.";
  return `Retenciones de enero a ${nombreMes(r.restarHastaMes)}.`;
}

export function calcularRentaQuinta(e: EntradaRentaQuinta): ResultadoCalculo {
  const reglas = DIVISORES_QUINTA[e.mesActual];
  const rentaBruta = e.sueldoMensual * 12 + e.gratificacionesAnio + e.otrosIngresosAnio;
  const rentaNeta = Math.max(0, rentaBruta - DEDUCCION_QUINTA);
  const tramos = impuestoPorTramos(rentaNeta);
  const impuesto = tramos.reduce((acc, t) => acc + t.impuesto, 0);
  const previas = reglas.restarHastaMes === 0 ? 0 : e.retencionesPrevias;
  const retencion = Math.max(0, (impuesto - previas) / reglas.divisor);

  const conceptos = [
    concepto("renta-bruta", "Renta bruta anual proyectada", rentaBruta, "informativo",
      `${formatearMonto(e.sueldoMensual)} × 12 + gratificaciones + otros`),
    concepto("deduccion", `Deducción de ${PARAMETROS.deduccionQuintaUit} UIT`, DEDUCCION_QUINTA, "informativo"),
    concepto("renta-neta", "Renta neta imponible", rentaNeta, "informativo"),
    ...tramos
      .filter((t) => t.base > 0)
      .map((t, i) =>
        concepto(`tramo-${i}`, `Tramo ${formatearPorcentaje(t.tasa)}`, t.impuesto, "informativo",
          `${formatearMonto(t.base)} × ${formatearPorcentaje(t.tasa)}`)
      ),
    concepto("impuesto-anual", "Impuesto anual proyectado", impuesto, "informativo"),
    ...(previas > 0 ? [concepto("previas", "Retenciones previas que se restan", previas, "informativo")] : []),
  ];

  const advertencias: string[] = [];
  if (rentaNeta === 0) advertencias.push("Tus ingresos anuales no superan las 7 UIT: no te corresponde retención.");
  advertencias.push("Suponemos que ganaste el mismo sueldo en los meses anteriores del año.");
  if (e.mesActual === 12) advertencias.push("En diciembre se hace el ajuste final: se retiene lo que falta del impuesto del año.");
  if (previas > impuesto) advertencias.push("Tus retenciones previas superan el impuesto proyectado: este mes no te deberían retener.");

  const formula =
    reglas.restarHastaMes === 0
      ? `Impuesto anual ÷ ${reglas.divisor}`
      : reglas.divisor === 1
        ? "Impuesto anual − retenciones previas"
        : `(Impuesto anual − retenciones previas) ÷ ${reglas.divisor}`;

  return resultado({
    total: redondear(retencion),
    etiquetaTotal: `Retención de ${nombreMes(e.mesActual)}`,
    conceptos,
    advertencias,
    pasos: [
      `Renta bruta proyectada: ${formatearMonto(rentaBruta)}.`,
      `Menos ${PARAMETROS.deduccionQuintaUit} UIT (${formatearMonto(DEDUCCION_QUINTA)}) = ${formatearMonto(rentaNeta)}.`,
      `Impuesto anual por tramos: ${formatearMonto(impuesto)}.`,
      `Retención de ${nombreMes(e.mesActual)}: ${formula}.`,
    ],
    baseLegal: ["TUO de la Ley del Impuesto a la Renta, arts. 46, 53 y 75", "Reglamento de la LIR, art. 40"],
  });
}
