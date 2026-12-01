import { z } from "zod";

/** Convierte campos vacíos (NaN, '' o null) en undefined antes de validar. */
const vacioAIndefinido = (v: unknown) =>
  v === "" || v === null || (typeof v === "number" && Number.isNaN(v)) ? undefined : v;

export const montoRequerido = (mensajeVacio: string, mensajeCero = "Ingresa un monto mayor a cero") =>
  z.preprocess(
    vacioAIndefinido,
    z
      .number({ error: mensajeVacio })
      .positive(mensajeCero)
      .max(1_000_000, "El monto parece demasiado alto")
  );

export const montoOpcional = () =>
  z.preprocess(
    vacioAIndefinido,
    z.number({ error: "Ingresa un número válido" }).min(0, "No puede ser negativo").max(1_000_000, "El monto parece demasiado alto").optional()
  );

export const montoCeroOMas = (mensajeVacio: string) =>
  z.preprocess(
    vacioAIndefinido,
    z.number({ error: mensajeVacio }).min(0, "No puede ser negativo").max(10_000_000, "El monto parece demasiado alto")
  );

export const fechaRequerida = (mensaje: string) =>
  z.string({ error: mensaje }).regex(/^\d{4}-\d{2}-\d{2}$/, mensaje);

export const fechaOpcional = () =>
  z.preprocess(vacioAIndefinido, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha no válida").optional());

export const regimenSchema = z.enum(["general", "pequena", "micro"], { error: "Elige tu régimen laboral" });
export const seguroSchema = z.enum(["essalud", "eps"], { error: "Elige tu seguro de salud" });

/** Año como texto (viene de un select) convertido a número. */
export const anioSchema = z
  .string({ error: "Elige el año" })
  .regex(/^\d{4}$/, "Elige el año")
  .transform(Number);

export const ANIOS = ["2025", "2026", "2027"] as const;
