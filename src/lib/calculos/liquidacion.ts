import {
  FECHAS_PAGO,
  INDEMNIZACION,
  MESES_MINIMOS_BENEFICIOS,
  PERIODO_PRUEBA_MESES,
  PLAZO_PAGO_LIQUIDACION_HORAS,
  REGIMENES,
} from "@/lib/parametros/parametros";
import { formatearMonto, formatearPorcentaje } from "@/lib/format";
import type { ConceptoResultado, EntradaLiquidacion, PeriodoGratificacion, ResultadoCalculo } from "@/types";
import { concepto, remuneracionComputable, resultado, tasaBonificacion, totalNeto } from "./comun";
import { mesesComputablesGratificacion, montoGratificacion } from "./gratificacion";
import { montoCts } from "./cts";
import { aIso, enMeses, mayorFecha, parsearFecha, sumarDias, textoTiempo, tiempoComputable } from "./utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** Periodo de CTS en el que cae la fecha de cese. */
export function periodoCtsDeCese(cese: string): { inicio: string; pagoGrati: string; periodoGrati: PeriodoGratificacion; anioGrati: number } {
  const f = parsearFecha(cese);
  const anio = f.getFullYear();
  const mes = f.getMonth() + 1;
  if (mes >= 5 && mes <= 10) {
    const g = FECHAS_PAGO.gratificacionJulio;
    return { inicio: `${anio}-05-01`, pagoGrati: `${anio}-${pad(g.mes)}-${pad(g.dia)}`, periodoGrati: "julio", anioGrati: anio };
  }
  const inicioAnio = mes >= 11 ? anio : anio - 1;
  const g = FECHAS_PAGO.gratificacionDiciembre;
  return {
    inicio: `${inicioAnio}-11-01`,
    pagoGrati: `${inicioAnio}-${pad(g.mes)}-${pad(g.dia)}`,
    periodoGrati: "diciembre",
    anioGrati: inicioAnio,
  };
}

/** Inicio del año vacacional en curso (último aniversario de ingreso antes del cese). */
export function inicioRecordVacacional(ingreso: string, cese: string): string {
  const i = parsearFecha(ingreso);
  const c = parsearFecha(cese);
  let anio = c.getFullYear();
  let aniversario = new Date(anio, i.getMonth(), i.getDate());
  if (aniversario > c) {
    anio -= 1;
    aniversario = new Date(anio, i.getMonth(), i.getDate());
  }
  return mayorFecha(aIso(aniversario), ingreso);
}

export function calcularLiquidacion(e: EntradaLiquidacion): ResultadoCalculo {
  const regimen = REGIMENES[e.regimen];
  const rc = remuneracionComputable(e);
  const tasaBonif = tasaBonificacion(e.seguro);
  const servicio = tiempoComputable(e.fechaIngreso, e.fechaCese);
  const conceptos: ConceptoResultado[] = [concepto("remuneracion", "Remuneración computable", rc, "informativo")];
  const advertencias: string[] = [];
  const pasos: string[] = [`Tiempo de servicios: ${textoTiempo(servicio)}. Remuneración computable: ${formatearMonto(rc)}.`];
  const tieneMinimo = enMeses(servicio) >= MESES_MINIMOS_BENEFICIOS;

  if (!tieneMinimo) {
    advertencias.push("Trabajaste menos de un mes: no corresponden CTS, gratificación ni vacaciones truncas.");
  }

  // 1) CTS trunca: desde el inicio del periodo de CTS en curso hasta el cese
  if (regimen.factorCts > 0 && tieneMinimo) {
    const p = periodoCtsDeCese(e.fechaCese);
    const tiempo = tiempoComputable(mayorFecha(e.fechaIngreso, p.inicio), e.fechaCese);
    // Si en el periodo ya se pagó una gratificación, se suma 1/6 de ella
    let sexto = 0;
    if (e.fechaCese >= p.pagoGrati) {
      const meses = mesesComputablesGratificacion(p.periodoGrati, p.anioGrati, e.fechaIngreso);
      sexto = montoGratificacion(rc, meses, regimen.factorGratificacion, 0).gratificacion / 6;
    }
    const computable = rc + sexto;
    const { porMeses, porDias } = montoCts(computable, tiempo, regimen.factorCts);
    conceptos.push(
      concepto("cts", "CTS trunca", porMeses + porDias, "ingreso",
        `${formatearMonto(computable)}${sexto > 0 ? " (incluye 1/6 de gratificación)" : ""} · ${textoTiempo(tiempo)}`)
    );
    pasos.push(`CTS trunca por ${textoTiempo(tiempo)} desde el último depósito.`);
    const mesCese = parsearFecha(e.fechaCese).getMonth() + 1;
    const diaCese = parsearFecha(e.fechaCese).getDate();
    if ((mesCese === FECHAS_PAGO.ctsMayo.mes || mesCese === FECHAS_PAGO.ctsNoviembre.mes) && diaCese <= FECHAS_PAGO.ctsMayo.dia) {
      advertencias.push("Si tu empleador aún no depositó la CTS del semestre anterior, también debe pagártela.");
    }
  }

  // 2) Gratificación trunca (+ gratificación de julio pendiente si cesó entre el 1 y el 14 de julio)
  if (regimen.factorGratificacion > 0 && tieneMinimo) {
    const f = parsearFecha(e.fechaCese);
    const anio = f.getFullYear();
    const periodo: PeriodoGratificacion = f.getMonth() < 6 ? "julio" : "diciembre";
    const pagoJulio = `${anio}-${pad(FECHAS_PAGO.gratificacionJulio.mes)}-${pad(FECHAS_PAGO.gratificacionJulio.dia)}`;

    if (periodo === "diciembre" && e.fechaCese < pagoJulio) {
      const mesesJul = mesesComputablesGratificacion("julio", anio, e.fechaIngreso);
      if (mesesJul > 0) {
        const g = montoGratificacion(rc, mesesJul, regimen.factorGratificacion, tasaBonif);
        conceptos.push(
          concepto("gratificacion-julio", "Gratificación de julio pendiente", g.gratificacion, "ingreso", `${mesesJul} meses del semestre enero – junio`),
          concepto("bonificacion-julio", `Bonificación de julio (${formatearPorcentaje(tasaBonif)})`, g.bonificacion, "ingreso")
        );
        pasos.push("Cesaste antes del 15 de julio: se incluye la gratificación de julio pendiente.");
      }
    }

    const meses = mesesComputablesGratificacion(periodo, anio, e.fechaIngreso, e.fechaCese);
    if (meses > 0) {
      const g = montoGratificacion(rc, meses, regimen.factorGratificacion, tasaBonif);
      conceptos.push(
        concepto("gratificacion", "Gratificación trunca", g.gratificacion, "ingreso",
          `${formatearMonto(rc)}${regimen.factorGratificacion < 1 ? " × 50%" : ""} ÷ 6 × ${meses} ${meses === 1 ? "mes" : "meses"}`),
        concepto("bonificacion", `Bonificación extraordinaria (${formatearPorcentaje(tasaBonif)})`, g.bonificacion, "ingreso")
      );
      pasos.push(`Gratificación trunca por ${meses} meses calendario completos del semestre.`);
    }
  }

  // 3) Vacaciones truncas: desde el último aniversario hasta el cese
  if (tieneMinimo) {
    const factorVac = regimen.diasVacaciones / 30;
    const desdeVac = inicioRecordVacacional(e.fechaIngreso, e.fechaCese);
    const tVac = tiempoComputable(desdeVac, e.fechaCese);
    const vac = ((rc * factorVac) / 12) * tVac.meses + ((rc * factorVac) / 360) * tVac.dias;
    if (vac > 0) {
      conceptos.push(
        concepto("vacaciones-truncas", "Vacaciones truncas", vac, "ingreso",
          `${textoTiempo(tVac)} · ${regimen.diasVacaciones} días por año`)
      );
      pasos.push(`Vacaciones truncas por ${textoTiempo(tVac)} del último año vacacional.`);
    }
  }

  // 4) Vacaciones pendientes (ganadas y no gozadas)
  if (e.diasVacacionesPendientes > 0) {
    conceptos.push(
      concepto("vacaciones-pendientes", "Vacaciones pendientes", (rc / 30) * e.diasVacacionesPendientes, "ingreso",
        `${formatearMonto(rc)} ÷ 30 × ${e.diasVacacionesPendientes} días`)
    );
    advertencias.push(
      "Si ya venció el plazo para gozar esas vacaciones, además te corresponde una indemnización vacacional (una remuneración por cada periodo no gozado)."
    );
  }

  // 5) Indemnización por despido arbitrario
  if (e.motivo === "despido_arbitrario") {
    if (enMeses(servicio) < PERIODO_PRUEBA_MESES) {
      advertencias.push(`No corresponde indemnización: no superaste el periodo de prueba de ${PERIODO_PRUEBA_MESES} meses.`);
    } else {
      let monto = 0;
      let detalle = "";
      if (e.tipoContrato === "plazo_fijo" && e.fechaFinContrato && e.regimen === "general") {
        const faltan = tiempoComputable(sumarDias(e.fechaCese, 1), e.fechaFinContrato);
        const r = INDEMNIZACION.plazoFijo;
        monto = Math.min(rc * r.remuneracionesPorMes * enMeses(faltan), rc * r.topeRemuneraciones);
        detalle = `1.5 remuneraciones × ${textoTiempo(faltan)} que faltaban del contrato`;
      } else if (e.regimen === "general") {
        const r = INDEMNIZACION.general;
        monto = Math.min(rc * r.remuneracionesPorAnio * (enMeses(servicio) / 12), rc * r.topeRemuneraciones);
        detalle = `1.5 remuneraciones por año · ${textoTiempo(servicio)} (tope ${r.topeRemuneraciones})`;
      } else {
        const r = INDEMNIZACION[e.regimen];
        const dias = Math.min(r.diasPorAnio * (enMeses(servicio) / 12), r.topeDias);
        monto = (rc / 30) * dias;
        detalle = `${r.diasPorAnio} remuneraciones diarias por año (tope ${r.topeDias})`;
        if (e.tipoContrato === "plazo_fijo") {
          // TODO: confirmar la regla de contratos a plazo fijo en la Ley Mype
          advertencias.push("En contratos a plazo fijo de una mype aplicamos la indemnización del régimen Mype. Confírmalo con un especialista.");
        }
      }
      if (monto > 0) {
        conceptos.push(concepto("indemnizacion", "Indemnización por despido arbitrario", monto, "ingreso", detalle));
        pasos.push("Se suma la indemnización por despido arbitrario.");
      }
    }
  } else if (e.motivo === "renuncia") {
    advertencias.push("Por renuncia voluntaria no corresponde indemnización.");
  } else if (e.motivo === "fin_contrato") {
    advertencias.push("Al terminar el contrato en su fecha no corresponde indemnización.");
  }

  if (e.regimen === "micro") advertencias.push("En la microempresa no corresponden CTS ni gratificaciones.");
  advertencias.push(`Tu empleador debe pagarte dentro de las ${PLAZO_PAGO_LIQUIDACION_HORAS} horas siguientes al cese.`);

  return resultado({
    total: totalNeto(conceptos),
    etiquetaTotal: "Total de tu liquidación",
    conceptos,
    pasos,
    advertencias,
    baseLegal: [
      "DS 001-97-TR (CTS)",
      "Ley 27735 (gratificaciones)",
      "DL 713 (vacaciones)",
      "DS 003-97-TR, arts. 34, 38 y 76 (indemnización)",
      ...(e.regimen !== "general" ? ["DS 013-2013-PRODUCE (Ley Mype)"] : []),
    ],
  });
}
