import { describe, expect, it } from "vitest";
import { calcularSueldoNeto } from "@/lib/calculos/sueldo-neto";
import type { EntradaSueldoNeto } from "@/types";

const base: EntradaSueldoNeto = { sueldoBasico: 3000, tieneAsignacionFamiliar: false, sistemaPensiones: "onp" };
const monto = (r: ReturnType<typeof calcularSueldoNeto>, clave: string) =>
  r.conceptos.find((c) => c.clave === clave)?.monto;

describe("calcularSueldoNeto", () => {
  it("ONP con S/ 3,000", () => {
    const r = calcularSueldoNeto(base);
    expect(monto(r, "pension")).toBe(390);
    // renta: 3,000×12 + 3,000×2×1.09 = 42,540 − 38,500 = 4,040 × 8% = 323.20 ÷ 12
    expect(monto(r, "quinta")).toBe(26.93);
    expect(r.total).toBe(2583.07);
  });

  it("AFP Habitat con comisión por flujo, S/ 5,000", () => {
    const r = calcularSueldoNeto({ ...base, sueldoBasico: 5000, sistemaPensiones: "afp", afp: "habitat" });
    // 10% + 1.37% + 1.47% = 642
    expect(monto(r, "pension")).toBe(642);
    expect(monto(r, "quinta")).toBe(240.5);
    expect(r.total).toBe(4117.5);
  });

  it("AFP con comisión mixta: sin comisión sobre el sueldo", () => {
    const r = calcularSueldoNeto({ ...base, sueldoBasico: 5000, sistemaPensiones: "afp", afp: "habitat", comisionMixta: true });
    expect(monto(r, "pension")).toBe(568.5);
    expect(r.total).toBe(4191);
  });

  it("prima de seguro con tope en la remuneración máxima asegurable", () => {
    const r = calcularSueldoNeto({ ...base, sueldoBasico: 20000, sistemaPensiones: "afp", afp: "prima", comisionMixta: true });
    // 2,000 + 12,732.70 × 1.37%
    expect(monto(r, "pension")).toBe(2174.44);
  });

  it("sueldo bajo: no hay retención de 5ta", () => {
    const r = calcularSueldoNeto({ ...base, sueldoBasico: 1500 });
    expect(monto(r, "quinta")).toBe(0);
  });
});
