import { ASIGNACION_FAMILIAR, DEDUCCION_QUINTA, PARAMETROS } from "@/lib/parametros/parametros";
import { formatearMonto, formatearPorcentaje } from "@/lib/format";
import type { ExplicacionCalculo } from "@/types";

const bonif = formatearPorcentaje(PARAMETROS.bonifExtraordinariaEssalud);
const asig = formatearMonto(ASIGNACION_FAMILIAR);

// Ejemplos ilustrativos con un sueldo de S/ 3,000 (no es un valor legal).
const SUELDO_EJEMPLO = 3000;
const rcEjemplo = SUELDO_EJEMPLO + ASIGNACION_FAMILIAR;

export const EXPLICACIONES: Record<string, ExplicacionCalculo> = {
  gratificacion: {
    calculadora: "gratificacion",
    pasos: [
      { titulo: "Suma tu remuneración computable", texto: `Sueldo básico + asignación familiar (${asig}) + promedio de horas extras y comisiones.` },
      { titulo: "Cuenta los meses completos", texto: "Solo cuentan los meses calendario completos trabajados en el semestre (enero – junio o julio – diciembre). Los días sueltos no suman." },
      { titulo: "Calcula la gratificación", texto: "Divide la remuneración entre 6 y multiplícala por los meses trabajados." },
      { titulo: "Agrega la bonificación", texto: `Suma el ${bonif} de la gratificación si estás en EsSalud.` },
    ],
    formula: [
      { titulo: "Gratificación", expresion: "Remuneración computable ÷ 6 × meses trabajados" },
      { titulo: "Bonificación extraordinaria", expresion: `Gratificación × ${bonif}`, nota: "6.75% si tienes EPS." },
    ],
    ejemplo: {
      titulo: `Sueldo de ${formatearMonto(SUELDO_EJEMPLO)} con hijos, 6 meses trabajados`,
      lineas: [
        { texto: "Remuneración computable", monto: rcEjemplo },
        { texto: "Gratificación (÷ 6 × 6)", monto: rcEjemplo },
        { texto: `Bonificación (${bonif})`, monto: rcEjemplo * PARAMETROS.bonifExtraordinariaEssalud },
        { texto: "Total", monto: rcEjemplo * (1 + PARAMETROS.bonifExtraordinariaEssalud) },
      ],
    },
    baseLegal: ["Ley 27735 y su reglamento (DS 005-2002-TR)", "Ley 29351 y Ley 30334 (bonificación extraordinaria)"],
  },
  cts: {
    calculadora: "cts",
    pasos: [
      { titulo: "Suma tu remuneración computable", texto: "Sueldo + asignación familiar + 1/6 de la última gratificación." },
      { titulo: "Cuenta el tiempo del periodo", texto: "Meses y días trabajados en el periodo (noviembre – abril o mayo – octubre)." },
      { titulo: "Calcula la CTS", texto: "Por cada mes: remuneración ÷ 12. Por cada día: remuneración ÷ 360." },
    ],
    formula: [
      { titulo: "CTS", expresion: "(Remuneración computable ÷ 12 × meses) + (Remuneración computable ÷ 360 × días)" },
    ],
    ejemplo: {
      titulo: `Sueldo de ${formatearMonto(SUELDO_EJEMPLO)} con hijos, periodo completo`,
      lineas: [
        { texto: "Remuneración", monto: rcEjemplo },
        { texto: "1/6 de gratificación", monto: rcEjemplo / 6 },
        { texto: "CTS (÷ 12 × 6)", monto: ((rcEjemplo + rcEjemplo / 6) / 12) * 6 },
      ],
    },
    baseLegal: ["DS 001-97-TR (TUO de la Ley de CTS)", "DS 004-97-TR (reglamento)"],
  },
  liquidacion: {
    calculadora: "liquidacion",
    pasos: [
      { titulo: "CTS trunca", texto: "La CTS desde el último depósito hasta tu fecha de cese." },
      { titulo: "Gratificación trunca", texto: "La parte proporcional de la gratificación del semestre, con su bonificación." },
      { titulo: "Vacaciones", texto: "Vacaciones truncas por el último año incompleto y las vacaciones no gozadas." },
      { titulo: "Indemnización", texto: "Solo si hubo despido arbitrario." },
    ],
    formula: [
      { titulo: "Liquidación", expresion: "CTS trunca + gratificación trunca + bonificación + vacaciones + indemnización" },
    ],
    ejemplo: {
      titulo: `Sueldo de ${formatearMonto(SUELDO_EJEMPLO)}, renuncia con 3 meses en el semestre`,
      lineas: [
        { texto: "Gratificación trunca (÷ 6 × 3)", monto: (SUELDO_EJEMPLO / 6) * 3 },
        { texto: `Bonificación (${bonif})`, monto: (SUELDO_EJEMPLO / 6) * 3 * PARAMETROS.bonifExtraordinariaEssalud },
        { texto: "Vacaciones truncas (÷ 12 × 3)", monto: (SUELDO_EJEMPLO / 12) * 3 },
      ],
    },
    baseLegal: ["DS 001-97-TR (CTS)", "Ley 27735 (gratificaciones)", "DL 713 (vacaciones)", "DS 003-97-TR (indemnización)"],
  },
  "sueldo-neto": {
    calculadora: "sueldo-neto",
    pasos: [
      { titulo: "Calcula tu sueldo bruto", texto: "Sueldo básico + asignación familiar + otros ingresos." },
      { titulo: "Resta la pensión", texto: `ONP (${formatearPorcentaje(PARAMETROS.onpPct)}) o AFP (10% + prima de seguro + comisión).` },
      { titulo: "Resta la renta de 5ta", texto: "Si tus ingresos del año superan 7 UIT, se retiene una parte cada mes." },
    ],
    formula: [
      { titulo: "Sueldo neto", expresion: "Sueldo bruto − pensión − retención de 5ta" },
    ],
    ejemplo: {
      titulo: `Sueldo de ${formatearMonto(SUELDO_EJEMPLO)} en ONP`,
      lineas: [
        { texto: "Sueldo bruto", monto: SUELDO_EJEMPLO },
        { texto: `ONP (${formatearPorcentaje(PARAMETROS.onpPct)})`, monto: -SUELDO_EJEMPLO * PARAMETROS.onpPct },
        { texto: "Neto aproximado (sin 5ta)", monto: SUELDO_EJEMPLO * (1 - PARAMETROS.onpPct) },
      ],
    },
    baseLegal: ["DL 19990 (ONP)", "TUO de la Ley del SPP (DS 054-97-EF)", "TUO de la Ley del Impuesto a la Renta"],
  },
  "renta-quinta": {
    calculadora: "renta-quinta",
    pasos: [
      { titulo: "Proyecta tu renta anual", texto: "Sueldo × 12 + gratificaciones + otros ingresos del año." },
      { titulo: `Resta ${PARAMETROS.deduccionQuintaUit} UIT`, texto: `La deducción fija es de ${formatearMonto(DEDUCCION_QUINTA)}.` },
      { titulo: "Aplica la escala", texto: "8%, 14%, 17%, 20% y 30% según el tramo en UIT." },
      { titulo: "Divide según el mes", texto: "Enero a marzo: ÷ 12. Abril: resta lo retenido y ÷ 9. Mayo a julio: ÷ 8. Agosto: ÷ 5. Setiembre a noviembre: ÷ 4. Diciembre: ajuste final." },
    ],
    formula: [
      { titulo: "Renta neta", expresion: `Renta bruta anual − ${PARAMETROS.deduccionQuintaUit} UIT` },
      { titulo: "Retención del mes", expresion: "(Impuesto anual − retenciones previas) ÷ divisor del mes", nota: "Divisores 12, 9, 8, 5 y 4 según el art. 40 del Reglamento de la LIR." },
    ],
    ejemplo: {
      titulo: "Sueldo de S/ 5,000 (12 sueldos + 2 gratificaciones)",
      lineas: [
        { texto: "Renta bruta anual", monto: 5000 * 14 },
        { texto: `Deducción ${PARAMETROS.deduccionQuintaUit} UIT`, monto: -DEDUCCION_QUINTA },
        { texto: "Renta neta", monto: 5000 * 14 - DEDUCCION_QUINTA },
      ],
    },
    baseLegal: ["TUO de la Ley del Impuesto a la Renta, art. 53 y 75", "Reglamento de la LIR, art. 40"],
  },
};
