import {
  AFP_APORTE_FONDO,
  AFP_COMISION_MIXTA_FLUJO,
  AFP_RMA,
  AFP_TASAS,
  ASIGNACION_FAMILIAR,
  DEDUCCION_QUINTA,
  PARAMETROS,
} from "@/lib/parametros/parametros";
import { formatearMonto, formatearPorcentaje } from "@/lib/format";
import type { EntradaSueldoNeto, ResultadoCalculo } from "@/types";
import { concepto, impuestoAnual, remuneracionComputable, resultado, totalNeto } from "./comun";

/** Descuento de pensión mensual (sin redondear). */
export function descuentoPension(e: EntradaSueldoNeto, bruto: number) {
  if (e.sistemaPensiones === "onp") {
    return { total: bruto * PARAMETROS.onpPct, etiqueta: `ONP (${formatearPorcentaje(PARAMETROS.onpPct)})`, partes: [] as { etiqueta: string; monto: number }[] };
  }
  const afp = AFP_TASAS[e.afp ?? "habitat"];
  const comision = e.comisionMixta ? AFP_COMISION_MIXTA_FLUJO : afp.comisionFlujo;
  const aporte = bruto * AFP_APORTE_FONDO;
  const prima = Math.min(bruto, AFP_RMA) * afp.primaSeguro;
  const com = bruto * comision;
  return {
    total: aporte + prima + com,
    etiqueta: afp.nombre,
    partes: [
      { etiqueta: `Aporte al fondo (${formatearPorcentaje(AFP_APORTE_FONDO)})`, monto: aporte },
      { etiqueta: `Prima de seguro (${formatearPorcentaje(afp.primaSeguro)})`, monto: prima },
      { etiqueta: `Comisión ${e.comisionMixta ? "mixta" : "sobre flujo"} (${formatearPorcentaje(comision)})`, monto: com },
    ],
  };
}

/**
 * Retención de 5ta estimada del mes: impuesto anual ÷ 12,
 * proyectando 12 sueldos + 2 gratificaciones con bonificación del 9%.
 */
export function quintaMensualEstimada(bruto: number): { anual: number; rentaBruta: number; rentaNeta: number } {
  const rentaBruta = bruto * 12 + bruto * 2 * (1 + PARAMETROS.bonifExtraordinariaEssalud);
  const rentaNeta = Math.max(0, rentaBruta - DEDUCCION_QUINTA);
  return { anual: impuestoAnual(rentaNeta), rentaBruta, rentaNeta };
}

export function calcularSueldoNeto(e: EntradaSueldoNeto): ResultadoCalculo {
  const bruto = remuneracionComputable(e);
  const pension = descuentoPension(e, bruto);
  const quinta = quintaMensualEstimada(bruto);
  const otros = (e.promedioHorasExtras ?? 0) + (e.promedioComisiones ?? 0);

  const conceptos = [
    concepto("sueldo", "Sueldo básico", e.sueldoBasico, "ingreso"),
    ...(e.tieneAsignacionFamiliar ? [concepto("asignacion", "Asignación familiar", ASIGNACION_FAMILIAR, "ingreso")] : []),
    ...(otros > 0 ? [concepto("otros", "Otros ingresos", otros, "ingreso")] : []),
    concepto("pension", `${pension.etiqueta}${e.sistemaPensiones === "afp" ? ` (${formatearPorcentaje(pension.total / bruto)})` : ""}`,
      pension.total, "descuento",
      pension.partes.length ? pension.partes.map((p) => `${p.etiqueta}: ${formatearMonto(p.monto)}`).join(" · ") : undefined),
    concepto("quinta", "Retención de renta de 5ta (promedio)", quinta.anual / 12, "descuento",
      quinta.anual > 0 ? `Impuesto anual ${formatearMonto(quinta.anual)} ÷ 12` : "Tus ingresos no superan 7 UIT al año"),
  ];

  const advertencias: string[] = [];
  if (e.sistemaPensiones === "afp" && bruto > AFP_RMA)
    advertencias.push(`La prima de seguro se calcula solo hasta la remuneración máxima asegurable (${formatearMonto(AFP_RMA)}).`);
  advertencias.push("La renta de 5ta es un promedio mensual: tu empleador puede retener montos distintos cada mes.");

  return resultado({
    total: totalNeto(conceptos),
    etiquetaTotal: "Sueldo neto mensual",
    conceptos,
    advertencias,
    pasos: [
      `Sueldo bruto: ${formatearMonto(bruto)}.`,
      `Descuento de pensión (${pension.etiqueta}): ${formatearMonto(pension.total)}.`,
      `Renta anual proyectada ${formatearMonto(quinta.rentaBruta)} − 7 UIT = ${formatearMonto(quinta.rentaNeta)}; impuesto ${formatearMonto(quinta.anual)} ÷ 12.`,
    ],
    baseLegal: ["DL 19990 (ONP)", "TUO de la Ley del SPP (DS 054-97-EF)", "TUO de la Ley del Impuesto a la Renta, arts. 46 y 53"],
  });
}
