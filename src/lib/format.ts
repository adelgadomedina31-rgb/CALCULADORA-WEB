const formatoMoneda = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatoMonedaCorto = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** S/ 1,230.00 */
export function formatearMonto(monto: number): string {
  return formatoMoneda.format(monto);
}

/** S/ 1,230 (sin decimales, para tarjetas pequeñas) */
export function formatearMontoCorto(monto: number): string {
  return formatoMonedaCorto.format(monto);
}

/** 8% */
export function formatearPorcentaje(valor: number): string {
  return `${(valor * 100).toLocaleString("es-PE", { maximumFractionDigits: 2 })}%`;
}

/** Convierte 'aaaa-mm-dd' (ISO) a 'dd/mm/aaaa' sin problemas de zona horaria. */
export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.slice(0, 10).split("-");
  if (!anio || !mes || !dia) return iso;
  return `${dia}/${mes}/${anio}`;
}

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

export function nombreMes(numero: number): string {
  return MESES[numero - 1] ?? "";
}

/** '15 de diciembre de 2026' */
export function formatearFechaLarga(iso: string): string {
  const [anio, mes, dia] = iso.slice(0, 10).split("-").map(Number);
  return `${dia} de ${nombreMes(mes)} de ${anio}`;
}
