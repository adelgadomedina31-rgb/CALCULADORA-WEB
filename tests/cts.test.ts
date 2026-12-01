import { describe, expect, it } from "vitest";
import { calcularCts, estimarUltimaGratificacion } from "@/lib/calculos/cts";
import type { EntradaCts } from "@/types";

const base: EntradaCts = {
  regimen: "general",
  periodo: "noviembre",
  anio: 2026,
  sueldoBasico: 3000,
  tieneAsignacionFamiliar: false,
  ultimaGratificacion: 3000,
  fechaIngreso: "2020-01-01",
};

describe("calcularCts", () => {
  it("periodo completo: (3,000 + 3,000/6) ÷ 12 × 6", () => {
    const r = calcularCts(base);
    expect(r.total).toBe(1750);
  });

  it("ingreso el 15/06: 4 meses y 16 días", () => {
    const r = calcularCts({ ...base, fechaIngreso: "2026-06-15", ultimaGratificacion: 1000 });
    // computable 3,166.67 → 1,055.56 + 140.74
    expect(r.conceptos.find((c) => c.clave === "cts-meses")?.monto).toBe(1055.56);
    expect(r.conceptos.find((c) => c.clave === "cts-dias")?.monto).toBe(140.74);
    expect(r.total).toBe(1196.3);
  });

  it("CTS de mayo usa el periodo noviembre del año anterior – abril", () => {
    const r = calcularCts({ ...base, periodo: "mayo", fechaIngreso: "2025-12-01" });
    // dic–abr = 5 meses → 3,500 ÷ 12 × 5
    expect(r.total).toBe(1458.33);
  });

  it("pequeña empresa: la mitad", () => {
    const r = calcularCts({ ...base, regimen: "pequena", sueldoBasico: 2400, ultimaGratificacion: 1200 });
    expect(r.total).toBe(650);
  });

  it("microempresa: no corresponde", () => {
    expect(calcularCts({ ...base, regimen: "micro" }).noCorresponde).toBeTruthy();
  });

  it("menos de un mes en el periodo: pasa al siguiente depósito", () => {
    expect(calcularCts({ ...base, fechaIngreso: "2026-10-10" }).noCorresponde).toBeTruthy();
  });

  it("estimación de la última gratificación", () => {
    expect(
      estimarUltimaGratificacion({ sueldoBasico: 3000, tieneAsignacionFamiliar: true, regimen: "general" })
    ).toBe(3123);
    expect(estimarUltimaGratificacion({ sueldoBasico: 3000, tieneAsignacionFamiliar: false, regimen: "pequena" })).toBe(1500);
  });
});
