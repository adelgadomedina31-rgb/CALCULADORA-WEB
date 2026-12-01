import { describe, expect, it } from "vitest";
import { redondear, tiempoComputable, tiempoEntre } from "@/lib/calculos/utils";
import { impuestoAnual } from "@/lib/calculos/comun";

describe("tiempoEntre (meses calendario completos y días sueltos)", () => {
  it("semestre completo", () => {
    expect(tiempoEntre("2026-01-01", "2026-06-30")).toEqual({ meses: 6, dias: 0 });
  });
  it("ingreso a mitad de mes", () => {
    expect(tiempoEntre("2026-06-15", "2026-10-31")).toEqual({ meses: 4, dias: 16 });
  });
  it("febrero completo cuenta como mes", () => {
    expect(tiempoEntre("2026-02-01", "2026-02-28")).toEqual({ meses: 1, dias: 0 });
  });
  it("del 15 al 14 no es un mes calendario completo", () => {
    expect(tiempoEntre("2026-01-15", "2026-04-14")).toEqual({ meses: 2, dias: 31 });
  });
  it("fechas invertidas dan cero", () => {
    expect(tiempoEntre("2026-05-01", "2026-04-01")).toEqual({ meses: 0, dias: 0 });
  });
});

describe("tiempoComputable (días de 30 en 30 pasan a meses)", () => {
  it("convierte 31 días sueltos en 1 mes y 1 día", () => {
    expect(tiempoComputable("2026-01-15", "2026-04-14")).toEqual({ meses: 3, dias: 1 });
  });
});

describe("impuesto por tramos", () => {
  it("renta neta de S/ 46,580", () => {
    // 27,500 × 8% + 19,080 × 14% = 2,200 + 2,671.20
    expect(redondear(impuestoAnual(46580))).toBe(4871.2);
  });
  it("renta neta cero", () => {
    expect(impuestoAnual(0)).toBe(0);
  });
  it("llega al tramo de 30%", () => {
    // 5 UIT×8% + 15×14% + 15×17% + 10×20% + 5 UIT×30% (UIT 5,500)
    const esperado = 27500 * 0.08 + 82500 * 0.14 + 82500 * 0.17 + 55000 * 0.2 + 27500 * 0.3;
    expect(redondear(impuestoAnual(275000))).toBe(redondear(esperado));
  });
});
