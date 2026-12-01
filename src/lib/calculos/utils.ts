// Utilidades puras para los cálculos (sin React).

/** Redondea a 2 decimales. Usar solo al final de cada concepto. */
export function redondear(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/** Convierte 'aaaa-mm-dd' en una fecha local (sin desfase de zona horaria). */
export function parsearFecha(iso: string): Date {
  const [a, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(a, m - 1, d);
}

/** Convierte una fecha a 'aaaa-mm-dd'. */
export function aIso(fecha: Date): string {
  const mm = String(fecha.getMonth() + 1).padStart(2, "0");
  const dd = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${mm}-${dd}`;
}

/** Suma días a una fecha ISO. */
export function sumarDias(iso: string, dias: number): string {
  const f = parsearFecha(iso);
  f.setDate(f.getDate() + dias);
  return aIso(f);
}

/** Fecha ISO 'aaaa-mm-dd' de hoy en hora local. */
export function hoyIso(): string {
  return aIso(new Date());
}

export const mayorFecha = (a: string, b: string) => (a > b ? a : b);
export const menorFecha = (a: string, b: string) => (a < b ? a : b);

export interface Tiempo {
  /** Meses calendario completos (del día 1 al último día del mes). */
  meses: number;
  /** Días sueltos de los meses incompletos. */
  dias: number;
}

/**
 * Meses calendario completos y días sueltos entre dos fechas (ambas incluidas).
 * Ej.: 15/06 al 31/10 → 4 meses (jul–oct) y 16 días (15–30 de junio).
 */
export function tiempoEntre(desdeIso: string, hastaIso: string): Tiempo {
  if (hastaIso < desdeIso) return { meses: 0, dias: 0 };
  const desde = parsearFecha(desdeIso);
  const hasta = parsearFecha(hastaIso);
  let meses = 0;
  let dias = 0;
  let anio = desde.getFullYear();
  let mes = desde.getMonth();
  while (anio < hasta.getFullYear() || (anio === hasta.getFullYear() && mes <= hasta.getMonth())) {
    const primerDia = new Date(anio, mes, 1);
    const ultimoDia = new Date(anio, mes + 1, 0);
    const inicio = desde > primerDia ? desde : primerDia;
    const fin = hasta < ultimoDia ? hasta : ultimoDia;
    if (inicio.getTime() === primerDia.getTime() && fin.getTime() === ultimoDia.getTime()) {
      meses += 1;
    } else {
      dias += fin.getDate() - inicio.getDate() + 1;
    }
    mes += 1;
    if (mes > 11) {
      mes = 0;
      anio += 1;
    }
  }
  return { meses, dias };
}

/**
 * Igual que `tiempoEntre`, pero los días sueltos que llegan a 30 se convierten en meses
 * (mes laboral de 30 días). Se usa para CTS, vacaciones e indemnización.
 */
export function tiempoComputable(desdeIso: string, hastaIso: string): Tiempo {
  const t = tiempoEntre(desdeIso, hastaIso);
  return { meses: t.meses + Math.floor(t.dias / 30), dias: t.dias % 30 };
}

/** Tiempo expresado en meses (con días como fracción de 30). */
export function enMeses(t: Tiempo): number {
  return t.meses + t.dias / 30;
}

export function textoTiempo(t: Tiempo): string {
  const partes: string[] = [];
  if (t.meses > 0 || t.dias === 0) partes.push(`${t.meses} ${t.meses === 1 ? "mes" : "meses"}`);
  if (t.dias > 0) partes.push(`${t.dias} ${t.dias === 1 ? "día" : "días"}`);
  return partes.join(" y ");
}
