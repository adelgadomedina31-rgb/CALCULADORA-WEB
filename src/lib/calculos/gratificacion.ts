import { MESES_MINIMOS_BENEFICIOS, REGIMENES } from "@/lib/parametros/parametros";
import { formatearFecha, formatearMonto, formatearPorcentaje } from "@/lib/format";
import type { EntradaGratificacion, PeriodoGratificacion, ResultadoCalculo } from "@/types";
import { concepto, remuneracionComputable, resultado, tasaBonificacion, totalNeto } from "./comun";
import { mayorFecha, menorFecha, tiempoEntre } from "./utils";

const BASE_LEGAL = ["Ley 27735 y su reglamento (DS 005-2002-TR)", "Ley 30334 (bonificación extraordinaria)"];

export function semestreGratificacion(periodo: PeriodoGratificacion, anio: number) {
  return periodo === "julio"
    ? { inicio: `${anio}-01-01`, fin: `${anio}-06-30` }
    : { inicio: `${anio}-07-01`, fin: `${anio}-12-31` };
}

/**
 * Meses calendario completos trabajados dentro de un semestre.
 * Solo cuentan los meses completos (del 1 al último día); los días sueltos no suman.
 */
export function mesesComputablesGratificacion(
  periodo: PeriodoGratificacion,
  anio: number,
  fechaIngreso: string,
  fechaCese?: string
): number {
  const s = semestreGratificacion(periodo, anio);
  const desde = mayorFecha(fechaIngreso, s.inicio);
  const hasta = fechaCese ? menorFecha(fechaCese, s.fin) : s.fin;
  if (hasta < desde) return 0;
  return Math.min(6, tiempoEntre(desde, hasta).meses);
}

/** Monto de gratificación (sin bonificación) y su bonificación, sin redondear. */
export function montoGratificacion(rc: number, meses: number, factor: number, tasaBonif: number) {
  const gratificacion = ((rc * factor) / 6) * meses;
  return { gratificacion, bonificacion: gratificacion * tasaBonif };
}

export function calcularGratificacion(e: EntradaGratificacion): ResultadoCalculo {
  const regimen = REGIMENES[e.regimen];
  const titulo = `Gratificación de ${e.periodo} ${e.anio}`;

  if (regimen.factorGratificacion === 0) {
    return resultado({
      total: 0,
      etiquetaTotal: "Gratificación",
      conceptos: [],
      baseLegal: ["DS 013-2013-PRODUCE (Ley Mype)"],
      noCorresponde: "En la microempresa no corresponde el pago de gratificaciones de julio ni de diciembre.",
    });
  }

  const s = semestreGratificacion(e.periodo, e.anio);
  if (e.fechaIngreso > s.fin) {
    return resultado({
      total: 0,
      etiquetaTotal: titulo,
      conceptos: [],
      baseLegal: BASE_LEGAL,
      noCorresponde: `Ingresaste después del semestre (${formatearFecha(s.inicio)} – ${formatearFecha(s.fin)}). Revisa el año o el periodo elegido.`,
    });
  }
  if (e.fechaCese && e.fechaCese < s.inicio) {
    return resultado({
      total: 0,
      etiquetaTotal: titulo,
      conceptos: [],
      baseLegal: BASE_LEGAL,
      noCorresponde: "Tu fecha de cese es anterior al semestre elegido, así que no trabajaste en ese periodo.",
    });
  }

  const meses = mesesComputablesGratificacion(e.periodo, e.anio, e.fechaIngreso, e.fechaCese);
  if (meses < MESES_MINIMOS_BENEFICIOS) {
    return resultado({
      total: 0,
      etiquetaTotal: titulo,
      conceptos: [],
      baseLegal: BASE_LEGAL,
      noCorresponde:
        "Necesitas al menos un mes calendario completo trabajado en el semestre para recibir gratificación.",
    });
  }

  const rc = remuneracionComputable(e);
  const tasa = tasaBonificacion(e.seguro);
  const { gratificacion, bonificacion } = montoGratificacion(rc, meses, regimen.factorGratificacion, tasa);
  const factorTxt = regimen.factorGratificacion < 1 ? " × 50%" : "";
  const esTrunca = Boolean(e.fechaCese && e.fechaCese < s.fin);

  const conceptos = [
    concepto("remuneracion", "Remuneración computable", rc, "informativo"),
    concepto(
      "gratificacion",
      esTrunca ? `${titulo} (trunca)` : titulo,
      gratificacion,
      "ingreso",
      `${formatearMonto(rc)}${factorTxt} ÷ 6 × ${meses} ${meses === 1 ? "mes" : "meses"}`
    ),
    concepto(
      "bonificacion",
      `Bonificación extraordinaria (${formatearPorcentaje(tasa)})`,
      bonificacion,
      "ingreso",
      `${formatearMonto(gratificacion)} × ${formatearPorcentaje(tasa)}`
    ),
  ];

  const advertencias: string[] = [];
  if (meses < 6) advertencias.push(`Se consideran ${meses} meses calendario completos trabajados en el semestre.`);
  if (esTrunca) advertencias.push("Como dejaste de trabajar, es una gratificación trunca y se paga con tu liquidación.");
  if (e.regimen === "pequena") advertencias.push("En la pequeña empresa la gratificación equivale a media remuneración.");
  if ((e.promedioHorasExtras ?? 0) > 0)
    advertencias.push("Las horas extras solo cuentan si las recibiste en al menos 3 meses del semestre.");

  return resultado({
    total: totalNeto(conceptos),
    etiquetaTotal: "Total a recibir",
    conceptos,
    advertencias,
    baseLegal: e.regimen === "pequena" ? [...BASE_LEGAL, "DS 013-2013-PRODUCE (Ley Mype)"] : BASE_LEGAL,
    pasos: [
      `Remuneración computable: ${formatearMonto(rc)}.`,
      `Meses calendario completos en el semestre: ${meses}.`,
      `Gratificación: ${formatearMonto(rc)}${factorTxt} ÷ 6 × ${meses} = ${formatearMonto(gratificacion)}.`,
      `Bonificación extraordinaria: ${formatearPorcentaje(tasa)} = ${formatearMonto(bonificacion)}.`,
    ],
  });
}
