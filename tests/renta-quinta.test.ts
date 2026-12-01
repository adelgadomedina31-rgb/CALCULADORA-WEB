import { describe, expect, it } from "vitest";
import { calcularRentaQuinta } from "@/lib/calculos/renta-quinta";
import type { EntradaRentaQuinta } from "@/types";

const base: EntradaRentaQuinta = {
  sueldoMensual: 6000,
  mesActual: 11,
  gratificacionesAnio: 13080,
  otrosIngresosAnio: 0,
  retencionesPrevias: 2000,
};

describe("calcularRentaQuinta", () => {
  it("noviembre: (4,871.20 − 2,000) ÷ 4", () => {
    expect(calcularRentaQuinta(base).total).toBe(717.8);
  });
  it("enero: impuesto ÷ 12 sin restar retenciones", () => {
    expect(calcularRentaQuinta({ ...base, mesActual: 1 }).total).toBe(405.93);
  });
  it("abril: ÷ 9", () => {
    expect(calcularRentaQuinta({ ...base, mesActual: 4, retencionesPrevias: 1217.79 }).total).toBe(405.93);
  });
  it("diciembre: ajuste final", () => {
    expect(calcularRentaQuinta({ ...base, mesActual: 12, retencionesPrevias: 4000 }).total).toBe(871.2);
  });
  it("ingresos menores a 7 UIT: sin retención", () => {
    const r = calcularRentaQuinta({ ...base, sueldoMensual: 2000, gratificacionesAnio: 4360, retencionesPrevias: 0 });
    expect(r.total).toBe(0);
  });
  it("retenciones previas mayores al impuesto: no retiene", () => {
    expect(calcularRentaQuinta({ ...base, retencionesPrevias: 9000 }).total).toBe(0);
  });
});
