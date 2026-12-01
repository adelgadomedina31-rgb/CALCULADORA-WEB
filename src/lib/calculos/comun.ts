import { ASIGNACION_FAMILIAR, PARAMETROS } from "@/lib/parametros/parametros";
import type { ConceptoResultado, DatosRemuneracion, ResultadoCalculo, SeguroSalud, TramoRenta } from "@/types";
import { redondear } from "./utils";

/** Remuneración computable: sueldo + asignación familiar + promedios regulares. */
export function remuneracionComputable(datos: DatosRemuneracion): number {
  return (
    datos.sueldoBasico +
    (datos.tieneAsignacionFamiliar ? ASIGNACION_FAMILIAR : 0) +
    (datos.promedioHorasExtras ?? 0) +
    (datos.promedioComisiones ?? 0)
  );
}

export function tasaBonificacion(seguro: SeguroSalud): number {
  return seguro === "eps" ? PARAMETROS.bonifExtraordinariaEps : PARAMETROS.bonifExtraordinariaEssalud;
}

export interface FilaTramo {
  desde: number;
  hasta: number | null;
  tasa: number;
  base: number;
  impuesto: number;
}

/** Impuesto a la renta por tramos (montos sin redondear). */
export function impuestoPorTramos(
  rentaNeta: number,
  uit: number = PARAMETROS.uit,
  tramos: TramoRenta[] = PARAMETROS.tramosRenta
): FilaTramo[] {
  let limiteAnterior = 0;
  return tramos.map((tramo) => {
    const hasta = tramo.hastaUit === null ? null : tramo.hastaUit * uit;
    const tope = hasta ?? Number.POSITIVE_INFINITY;
    const base = Math.max(0, Math.min(rentaNeta, tope) - limiteAnterior);
    const fila = { desde: limiteAnterior, hasta, tasa: tramo.tasa, base, impuesto: base * tramo.tasa };
    limiteAnterior = tope;
    return fila;
  });
}

export function impuestoAnual(rentaNeta: number): number {
  return impuestoPorTramos(rentaNeta).reduce((acc, t) => acc + t.impuesto, 0);
}

export function concepto(
  clave: string,
  etiqueta: string,
  monto: number,
  tipo: ConceptoResultado["tipo"],
  detalle?: string
): ConceptoResultado {
  return { clave, etiqueta, monto: redondear(monto), tipo, detalle };
}

/** Suma ingresos y resta descuentos ya redondeados (ignora los informativos). */
export function totalNeto(conceptos: ConceptoResultado[]): number {
  return redondear(
    conceptos.reduce((acc, c) => {
      if (c.tipo === "ingreso") return acc + c.monto;
      if (c.tipo === "descuento") return acc - c.monto;
      return acc;
    }, 0)
  );
}

/** Arma un resultado con los campos comunes. */
export function resultado(
  datos: Omit<ResultadoCalculo, "esEjemplo" | "calculadoEl" | "advertencias" | "pasos"> &
    Partial<Pick<ResultadoCalculo, "advertencias" | "pasos">>
): ResultadoCalculo {
  return {
    advertencias: [],
    pasos: [],
    ...datos,
    esEjemplo: false,
    calculadoEl: new Date().toISOString(),
  };
}
