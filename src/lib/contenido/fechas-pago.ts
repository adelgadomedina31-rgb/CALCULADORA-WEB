import { FECHAS_PAGO } from "@/lib/parametros/parametros";
import type { FechaPago } from "@/types";

const f = (anio: number, clave: keyof typeof FECHAS_PAGO) =>
  `${anio}-${String(FECHAS_PAGO[clave].mes).padStart(2, "0")}-${String(FECHAS_PAGO[clave].dia).padStart(2, "0")}`;

/** Fechas de pago laborales de un año (plantilla). */
export function fechasDelAnio(anio: number): FechaPago[] {
  return [
    {
      concepto: "Declaración anual de renta",
      fechaLimite: f(anio, "declaracionAnual"),
      descripcion: "Plazo aproximado para la declaración anual. Varía según tu RUC.",
      calculadora: "renta-quinta",
    },
    {
      concepto: "CTS de mayo",
      fechaLimite: f(anio, "ctsMayo"),
      descripcion: "Depósito de CTS por el periodo noviembre – abril.",
      calculadora: "cts",
    },
    {
      concepto: "Gratificación de julio",
      fechaLimite: f(anio, "gratificacionJulio"),
      descripcion: "Gratificación por Fiestas Patrias (semestre enero – junio).",
      calculadora: "gratificacion",
    },
    {
      concepto: "CTS de noviembre",
      fechaLimite: f(anio, "ctsNoviembre"),
      descripcion: "Depósito de CTS por el periodo mayo – octubre.",
      calculadora: "cts",
    },
    {
      concepto: "Gratificación de diciembre",
      fechaLimite: f(anio, "gratificacionDiciembre"),
      descripcion: "Gratificación por Navidad (semestre julio – diciembre).",
      calculadora: "gratificacion",
    },
  ];
}

/** Próximas fechas desde hoy (incluye el año siguiente). */
export function proximasFechas(hoy: string, cantidad = 3): FechaPago[] {
  const anio = Number(hoy.slice(0, 4));
  return [...fechasDelAnio(anio), ...fechasDelAnio(anio + 1)]
    .filter((f) => f.fechaLimite >= hoy)
    .slice(0, cantidad);
}

/** Días que faltan entre hoy y una fecha ISO. */
export function diasFaltantes(hoy: string, fecha: string): number {
  const [a1, m1, d1] = hoy.split("-").map(Number);
  const [a2, m2, d2] = fecha.split("-").map(Number);
  const ms = Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1);
  return Math.round(ms / 86_400_000);
}

export function textoFaltan(dias: number): string {
  if (dias === 0) return "¡Es hoy!";
  if (dias === 1) return "Falta 1 día";
  return `Faltan ${dias} días`;
}
