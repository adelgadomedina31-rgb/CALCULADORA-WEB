import { describe, expect, it } from "vitest";
import { calcularLiquidacion, inicioRecordVacacional } from "@/lib/calculos/liquidacion";
import type { EntradaLiquidacion } from "@/types";

const base: EntradaLiquidacion = {
  regimen: "general",
  fechaIngreso: "2024-03-01",
  fechaCese: "2026-09-20",
  motivo: "renuncia",
  tipoContrato: "indeterminado",
  sueldoBasico: 3000,
  tieneAsignacionFamiliar: false,
  diasVacacionesPendientes: 0,
  seguro: "essalud",
};
const monto = (r: ReturnType<typeof calcularLiquidacion>, clave: string) =>
  r.conceptos.find((c) => c.clave === clave)?.monto;

describe("calcularLiquidacion", () => {
  it("renuncia el 20/09/2026 (ingreso 01/03/2024)", () => {
    const r = calcularLiquidacion(base);
    // CTS: (3,000 + 1/6 de julio 3,000) = 3,500 → ÷12×4 + ÷360×20
    expect(monto(r, "cts")).toBe(1361.11);
    // Gratificación trunca: julio y agosto
    expect(monto(r, "gratificacion")).toBe(1000);
    expect(monto(r, "bonificacion")).toBe(90);
    // Vacaciones truncas: 01/03 al 20/09 = 6 meses y 20 días
    expect(monto(r, "vacaciones-truncas")).toBe(1666.67);
    expect(monto(r, "indemnizacion")).toBeUndefined();
    expect(r.total).toBe(4117.78);
  });

  it("despido arbitrario: 1.5 remuneraciones por año (30 meses y 20 días)", () => {
    const r = calcularLiquidacion({ ...base, motivo: "despido_arbitrario" });
    expect(monto(r, "indemnizacion")).toBe(11500);
    expect(r.total).toBe(15617.78);
  });

  it("cese el 10/07 incluye la gratificación de julio pendiente", () => {
    const r = calcularLiquidacion({ ...base, fechaIngreso: "2025-01-01", fechaCese: "2026-07-10" });
    expect(monto(r, "gratificacion-julio")).toBe(3000);
    expect(monto(r, "bonificacion-julio")).toBe(270);
    expect(monto(r, "cts")).toBe(583.33); // mayo–junio + 10 días, sin 1/6
    expect(monto(r, "vacaciones-truncas")).toBe(1583.33);
    expect(r.total).toBe(5436.66);
  });

  it("vacaciones pendientes: remuneración ÷ 30 × días", () => {
    const r = calcularLiquidacion({ ...base, diasVacacionesPendientes: 15 });
    expect(monto(r, "vacaciones-pendientes")).toBe(1500);
  });

  it("despido antes de 3 meses: sin indemnización", () => {
    const r = calcularLiquidacion({ ...base, motivo: "despido_arbitrario", fechaIngreso: "2026-08-01", fechaCese: "2026-09-15" });
    expect(monto(r, "indemnizacion")).toBeUndefined();
    expect(r.advertencias.join(" ")).toMatch(/periodo de prueba/);
  });

  it("despido en plazo fijo: 1.5 remuneraciones por mes faltante", () => {
    const r = calcularLiquidacion({
      ...base,
      motivo: "despido_arbitrario",
      tipoContrato: "plazo_fijo",
      fechaIngreso: "2026-01-01",
      fechaCese: "2026-06-30",
      fechaFinContrato: "2026-12-31",
    });
    expect(monto(r, "indemnizacion")).toBe(27000);
  });

  it("tope de 12 remuneraciones en régimen general", () => {
    const r = calcularLiquidacion({ ...base, motivo: "despido_arbitrario", fechaIngreso: "2010-01-01" });
    expect(monto(r, "indemnizacion")).toBe(36000);
  });

  it("pequeña empresa: 20 días por año con tope de 120", () => {
    const r = calcularLiquidacion({
      ...base,
      regimen: "pequena",
      motivo: "despido_arbitrario",
      fechaIngreso: "2020-01-01",
      fechaCese: "2026-12-31",
    });
    expect(monto(r, "indemnizacion")).toBe(12000);
  });

  it("microempresa: sin CTS ni gratificación, con vacaciones de 15 días", () => {
    const r = calcularLiquidacion({ ...base, regimen: "micro" });
    expect(monto(r, "cts")).toBeUndefined();
    expect(monto(r, "gratificacion")).toBeUndefined();
    expect(monto(r, "vacaciones-truncas")).toBe(833.33);
  });

  it("récord vacacional desde el último aniversario", () => {
    expect(inicioRecordVacacional("2024-03-01", "2026-09-20")).toBe("2026-03-01");
    expect(inicioRecordVacacional("2024-10-15", "2026-09-20")).toBe("2025-10-15");
    expect(inicioRecordVacacional("2026-05-10", "2026-09-20")).toBe("2026-05-10");
  });
});
