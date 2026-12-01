import { z } from "zod";
import type { EntradaCts } from "@/types";
import { anioSchema, fechaRequerida, montoCeroOMas, montoOpcional, montoRequerido, regimenSchema } from "./comunes";

export const ctsSchema = z
  .object({
    regimen: regimenSchema,
    periodo: z.enum(["mayo", "noviembre"]),
    anio: anioSchema,
    sueldoBasico: montoRequerido("Ingresa tu sueldo básico", "Ingresa un sueldo mayor a cero"),
    tieneAsignacionFamiliar: z.boolean(),
    ultimaGratificacion: montoCeroOMas("Ingresa el monto de tu última gratificación (o 0)"),
    promedioOtrosIngresos: montoOpcional(),
    fechaIngreso: fechaRequerida("Ingresa tu fecha de ingreso"),
  })
  .transform(
    (d): EntradaCts => ({
      regimen: d.regimen,
      periodo: d.periodo,
      anio: d.anio,
      sueldoBasico: d.sueldoBasico,
      tieneAsignacionFamiliar: d.tieneAsignacionFamiliar,
      ultimaGratificacion: d.ultimaGratificacion,
      promedioComisiones: d.promedioOtrosIngresos,
      fechaIngreso: d.fechaIngreso,
    })
  );

export type CtsFormValues = z.input<typeof ctsSchema>;
