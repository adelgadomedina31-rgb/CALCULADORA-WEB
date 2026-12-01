import type { NombreAfp, ParametrosLegales, RegimenLaboral } from "@/types";

/**
 * ÚNICO lugar con valores legales (RMV, UIT, tasas, topes y plazos).
 * Ningún componente ni fórmula debe escribir estos números directamente.
 * Cuando cambie una norma, actualiza aquí el valor y la fecha `actualizadoAl`.
 */
export const PARAMETROS: ParametrosLegales = {
  anio: 2026,
  // RMV desde 01/10/2026 (DS 015-2026-TR).
  // Subirá a S/ 1,300 en el 1.er semestre de 2027 con un nuevo decreto.
  rmv: 1230,
  rmvVigenteDesde: "2026-10-01",
  uit: 5500, // DS 301-2025-EF
  asignacionFamiliarPct: 0.1, // 10% de la RMV (Ley 25129)
  bonifExtraordinariaEssalud: 0.09, // Ley 29351 y Ley 30334
  bonifExtraordinariaEps: 0.0675,
  onpPct: 0.13, // DL 19990
  deduccionQuintaUit: 7, // Art. 46 LIR
  // Art. 53 de la Ley del Impuesto a la Renta
  tramosRenta: [
    { hastaUit: 5, tasa: 0.08 },
    { hastaUit: 20, tasa: 0.14 },
    { hastaUit: 35, tasa: 0.17 },
    { hastaUit: 45, tasa: 0.2 },
    { hastaUit: null, tasa: 0.3 },
  ],
  actualizadoAl: "2026-11-26",
  fuentes: [
    { nombre: "El Peruano – Normas legales", url: "https://diariooficial.elperuano.pe" },
    { nombre: "SBS – Comisiones y primas de seguro de las AFP", url: "https://www.sbs.gob.pe" },
    { nombre: "SUNAT – Renta de quinta categoría", url: "https://www.sunat.gob.pe" },
    { nombre: "Ministerio de Trabajo (MTPE)", url: "https://www.gob.pe/mtpe" },
  ],
};

/** Asignación familiar en soles (10% de la RMV). */
export const ASIGNACION_FAMILIAR = PARAMETROS.rmv * PARAMETROS.asignacionFamiliarPct;

/** Deducción anual de renta de 5ta (7 UIT). */
export const DEDUCCION_QUINTA = PARAMETROS.uit * PARAMETROS.deduccionQuintaUit;

// ---------------------------------------------------------------------------
// Sistema Privado de Pensiones (AFP) — SBS, devengue octubre 2026
// ---------------------------------------------------------------------------

/** Aporte obligatorio al fondo AFP. */
export const AFP_APORTE_FONDO = 0.1;

/**
 * Remuneración máxima asegurable (RMA): tope para calcular la prima de seguro.
 * Vigente octubre – diciembre 2026 (SBS).
 */
export const AFP_RMA = 12732.7;

/**
 * Prima de seguro y comisión sobre el flujo (sueldo) por AFP.
 * Quien está en comisión MIXTA paga 0% sobre el flujo (cobra sobre el saldo del fondo).
 */
export const AFP_TASAS: Record<NombreAfp, { nombre: string; primaSeguro: number; comisionFlujo: number }> = {
  habitat: { nombre: "AFP Habitat", primaSeguro: 0.0137, comisionFlujo: 0.0147 },
  integra: { nombre: "AFP Integra", primaSeguro: 0.0137, comisionFlujo: 0.0155 },
  prima: { nombre: "Prima AFP", primaSeguro: 0.0137, comisionFlujo: 0.016 },
  profuturo: { nombre: "Profuturo AFP", primaSeguro: 0.0137, comisionFlujo: 0.0169 },
};
export const AFP_COMISION_MIXTA_FLUJO = 0;
export const AFP_TASAS_VIGENCIA = "devengue octubre 2026 (SBS)";

// ---------------------------------------------------------------------------
// Regímenes laborales (DS 003-97-TR, Ley Mype – DS 013-2013-PRODUCE)
// ---------------------------------------------------------------------------

export const REGIMENES = {
  general: {
    nombre: "Régimen general",
    descripcion: "Empresas grandes o sin inscripción en el REMYPE",
    factorGratificacion: 1, // una remuneración por semestre
    factorCts: 1, // una remuneración por año
    diasVacaciones: 30,
  },
  pequena: {
    nombre: "Pequeña empresa",
    descripcion: "Inscrita en el REMYPE como pequeña empresa",
    factorGratificacion: 0.5, // media remuneración
    factorCts: 0.5, // 15 remuneraciones diarias por año
    diasVacaciones: 15,
  },
  micro: {
    nombre: "Microempresa",
    descripcion: "Inscrita en el REMYPE como microempresa",
    factorGratificacion: 0,
    factorCts: 0,
    diasVacaciones: 15,
  },
} as const satisfies Record<RegimenLaboral, unknown>;

/** Periodo de prueba (meses) para tener derecho a indemnización por despido. */
export const PERIODO_PRUEBA_MESES = 3;

/** Meses de servicio mínimos para CTS, gratificación trunca y vacaciones truncas. */
export const MESES_MINIMOS_BENEFICIOS = 1;

/**
 * Indemnización por despido arbitrario.
 * - General: 1.5 remuneraciones por año (fracciones en dozavos y treintavos), tope 12 (art. 38 DS 003-97-TR).
 * - Plazo fijo: 1.5 remuneraciones por cada mes que faltaba, tope 12 (art. 76 DS 003-97-TR).
 * - Pequeña empresa: 20 remuneraciones diarias por año, tope 120.
 * - Microempresa: 10 remuneraciones diarias por año, tope 90.
 */
export const INDEMNIZACION = {
  general: { remuneracionesPorAnio: 1.5, topeRemuneraciones: 12 },
  pequena: { diasPorAnio: 20, topeDias: 120 },
  micro: { diasPorAnio: 10, topeDias: 90 },
  plazoFijo: { remuneracionesPorMes: 1.5, topeRemuneraciones: 12 },
} as const;

// ---------------------------------------------------------------------------
// Renta de 5ta: divisores de la retención mensual (art. 40 del Reglamento de la LIR)
// ---------------------------------------------------------------------------

/**
 * Para cada mes: entre cuánto se divide y qué retenciones previas se restan.
 * `restarHastaMes`: se restan las retenciones de enero hasta ese mes (0 = ninguna).
 */
export const DIVISORES_QUINTA: Record<number, { divisor: number; restarHastaMes: number }> = {
  1: { divisor: 12, restarHastaMes: 0 },
  2: { divisor: 12, restarHastaMes: 0 },
  3: { divisor: 12, restarHastaMes: 0 },
  4: { divisor: 9, restarHastaMes: 3 },
  5: { divisor: 8, restarHastaMes: 4 },
  6: { divisor: 8, restarHastaMes: 4 },
  7: { divisor: 8, restarHastaMes: 4 },
  8: { divisor: 5, restarHastaMes: 7 },
  9: { divisor: 4, restarHastaMes: 8 },
  10: { divisor: 4, restarHastaMes: 8 },
  11: { divisor: 4, restarHastaMes: 8 },
  12: { divisor: 1, restarHastaMes: 11 },
};

// ---------------------------------------------------------------------------
// Fechas de pago (día del mes)
// ---------------------------------------------------------------------------
export const FECHAS_PAGO = {
  ctsMayo: { mes: 5, dia: 15 },
  ctsNoviembre: { mes: 11, dia: 15 },
  gratificacionJulio: { mes: 7, dia: 15 },
  gratificacionDiciembre: { mes: 12, dia: 15 },
  // TODO: confirmar cronograma SUNAT de la declaración anual (depende del último dígito del RUC)
  declaracionAnual: { mes: 3, dia: 31 },
} as const;

/** Plazo para pagar la liquidación después del cese (horas). */
export const PLAZO_PAGO_LIQUIDACION_HORAS = 48;

/** Fecha "actualizado al" para mostrar en la web. */
export const ACTUALIZADO_AL = PARAMETROS.actualizadoAl;
