import { describe, expect, it } from "vitest";
import { calcularGratificacion } from "@/lib/calculos/gratificacion";
import type { EntradaGratificacion } from "@/types";

const base: EntradaGratificacion = {
  regimen: "general",
  periodo: "diciembre",
  anio: 2026,
  sueldoBasico: 3000,
  tieneAsignacionFamiliar: false,
  fechaIngreso: "2024-01-01",
  seguro: "essalud",
};
const monto = (r: ReturnType<typeof calcularGratificacion>, clave: string) =>
  r.conceptos.find((c) => c.clave === clave)?.monto;

describe("calcularGratificacion", () => {
  it("semestre completo con asignación familiar (RMV 1,230 → S/ 123)", () => {
    const r = calcularGratificacion({ ...base, tieneAsignacionFamiliar: true });
    expect(monto(r, "gratificacion")).toBe(3123);
    expect(monto(r, "bonificacion")).toBe(281.07);
    expect(r.total).toBe(3404.07);
    expect(r.esEjemplo).toBe(false);
  });

  it("ingreso el 15/08: solo cuentan setiembre a diciembre (4 meses)", () => {
    const r = calcularGratificacion({ ...base, fechaIngreso: "2026-08-15" });
    expect(monto(r, "gratificacion")).toBe(2000);
    expect(r.total).toBe(2180);
  });

  it("julio con ingreso el 10/01: febrero a junio (5 meses)", () => {
    const r = calcularGratificacion({ ...base, periodo: "julio", fechaIngreso: "2026-01-10" });
    expect(r.total).toBe(2725);
  });

  it("gratificación trunca al cesar el 20/10: julio, agosto y setiembre", () => {
    const r = calcularGratificacion({ ...base, fechaCese: "2026-10-20" });
    expect(monto(r, "gratificacion")).toBe(1500);
    expect(r.total).toBe(1635);
  });

  it("pequeña empresa con EPS: media remuneración y 6.75%", () => {
    const r = calcularGratificacion({ ...base, regimen: "pequena", seguro: "eps" });
    expect(monto(r, "gratificacion")).toBe(1500);
    expect(monto(r, "bonificacion")).toBe(101.25);
    expect(r.total).toBe(1601.25);
  });

  it("microempresa: no corresponde", () => {
    const r = calcularGratificacion({ ...base, regimen: "micro" });
    expect(r.noCorresponde).toBeTruthy();
    expect(r.total).toBe(0);
  });

  it("menos de un mes completo: no corresponde", () => {
    const r = calcularGratificacion({ ...base, fechaIngreso: "2026-12-05" });
    expect(r.noCorresponde).toBeTruthy();
  });

  it("ingreso posterior al semestre: no corresponde", () => {
    const r = calcularGratificacion({ ...base, periodo: "julio", fechaIngreso: "2026-08-01" });
    expect(r.noCorresponde).toBeTruthy();
  });
});
