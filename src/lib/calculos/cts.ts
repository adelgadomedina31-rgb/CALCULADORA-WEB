import { REGIMENES } from "@/lib/parametros/parametros";
import { formatearFecha, formatearMonto } from "@/lib/format";
import type { EntradaCts, PeriodoCts, ResultadoCalculo } from "@/types";
import { concepto, remuneracionComputable, resultado, totalNeto } from "./comun";
import { mayorFecha, textoTiempo, tiempoComputable, type Tiempo } from "./utils";

const BASE_LEGAL = ["DS 001-97-TR (TUO de la Ley de CTS)", "DS 004-97-TR (reglamento)"];

export function periodoCts(periodo: PeriodoCts, anio: number) {
  return periodo === "mayo"
    ? { inicio: `${anio - 1}-11-01`, fin: `${anio}-04-30` }
    : { inicio: `${anio}-05-01`, fin: `${anio}-10-31` };
}

/** CTS = (RC ÷ 12 × meses + RC ÷ 360 × días) × factor del régimen. Sin redondear. */
export function montoCts(computable: number, tiempo: Tiempo, factor: number): { porMeses: number; porDias: number } {
  return {
    porMeses: (computable / 12) * tiempo.meses * factor,
    porDias: (computable / 360) * tiempo.dias * factor,
  };
}

export function calcularCts(e: EntradaCts): ResultadoCalculo {
  const regimen = REGIMENES[e.regimen];

  if (regimen.factorCts === 0) {
    return resultado({
      total: 0,
      etiquetaTotal: "CTS",
      conceptos: [],
      baseLegal: ["DS 013-2013-PRODUCE (Ley Mype)"],
      noCorresponde: "En la microempresa no corresponde el depósito de CTS.",
    });
  }

  const p = periodoCts(e.periodo, e.anio);
  if (e.fechaIngreso > p.fin) {
    return resultado({
      total: 0,
      etiquetaTotal: "Depósito de CTS",
      conceptos: [],
      baseLegal: BASE_LEGAL,
      noCorresponde: `Ingresaste después del periodo (${formatearFecha(p.inicio)} – ${formatearFecha(p.fin)}). Revisa el periodo o el año.`,
    });
  }

  const tiempoBruto = tiempoComputable(mayorFecha(e.fechaIngreso, p.inicio), p.fin);
  const tiempo: Tiempo = tiempoBruto.meses >= 6 ? { meses: 6, dias: 0 } : tiempoBruto;

  if (e.fechaIngreso > p.inicio && tiempo.meses === 0) {
    return resultado({
      total: 0,
      etiquetaTotal: "Depósito de CTS",
      conceptos: [],
      baseLegal: BASE_LEGAL,
      noCorresponde:
        "Aún no cumples un mes de servicio en este periodo. Esos días se suman a tu siguiente depósito de CTS.",
    });
  }

  const rc = remuneracionComputable(e);
  const sexto = e.ultimaGratificacion / 6;
  const computable = rc + sexto;
  const { porMeses, porDias } = montoCts(computable, tiempo, regimen.factorCts);
  const factorTxt = regimen.factorCts < 1 ? " × 50%" : "";

  const conceptos = [
    concepto("remuneracion", "Remuneración mensual", rc, "informativo"),
    concepto("sexto", "1/6 de la última gratificación", sexto, "informativo", `${formatearMonto(e.ultimaGratificacion)} ÷ 6`),
    concepto("computable", "Remuneración computable", computable, "informativo"),
    concepto("cts-meses", `CTS por ${tiempo.meses} ${tiempo.meses === 1 ? "mes" : "meses"}`, porMeses, "ingreso",
      `${formatearMonto(computable)} ÷ 12 × ${tiempo.meses}${factorTxt}`),
    ...(tiempo.dias > 0
      ? [concepto("cts-dias", `CTS por ${tiempo.dias} días`, porDias, "ingreso",
          `${formatearMonto(computable)} ÷ 360 × ${tiempo.dias}${factorTxt}`)]
      : []),
  ];

  const advertencias: string[] = [];
  if (e.regimen === "pequena")
    advertencias.push("En la pequeña empresa la CTS equivale a 15 remuneraciones diarias por año (la mitad).");
  advertencias.push("Solo corresponde si tu jornada es de al menos 4 horas diarias en promedio.");

  return resultado({
    total: totalNeto(conceptos),
    etiquetaTotal: `Depósito de CTS de ${e.periodo}`,
    conceptos,
    advertencias,
    baseLegal: e.regimen === "pequena" ? [...BASE_LEGAL, "DS 013-2013-PRODUCE (Ley Mype)"] : BASE_LEGAL,
    pasos: [
      `Remuneración computable: ${formatearMonto(rc)} + 1/6 de gratificación (${formatearMonto(sexto)}) = ${formatearMonto(computable)}.`,
      `Tiempo computable en el periodo: ${textoTiempo(tiempo)}.`,
      `CTS: ${formatearMonto(computable)} ÷ 12 × ${tiempo.meses} + ${formatearMonto(computable)} ÷ 360 × ${tiempo.dias}${factorTxt}.`,
    ],
  });
}

/** Estima la última gratificación (semestre completo, sin bonificación) para "Calcular automáticamente". */
export function estimarUltimaGratificacion(
  datos: Pick<EntradaCts, "sueldoBasico" | "tieneAsignacionFamiliar" | "promedioComisiones" | "regimen">
): number {
  const rc = remuneracionComputable({ ...datos, promedioHorasExtras: 0 });
  return Math.round(rc * REGIMENES[datos.regimen].factorGratificacion * 100) / 100;
}
