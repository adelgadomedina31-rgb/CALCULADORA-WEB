import { z } from "zod";
import type { EntradaGratificacion } from "@/types";
import { anioSchema, fechaOpcional, fechaRequerida, montoOpcional, montoRequerido, regimenSchema, seguroSchema } from "./comunes";

export const gratificacionSchema = z
  .object({
    regimen: regimenSchema,
    periodo: z.enum(["julio", "diciembre"]),
    anio: anioSchema,
    sueldoBasico: montoRequerido("Ingresa tu sueldo básico", "Ingresa un sueldo mayor a cero"),
    tieneAsignacionFamiliar: z.boolean(),
    promedioHorasExtras: montoOpcional(),
    promedioComisiones: montoOpcional(),
    fechaIngreso: fechaRequerida("Ingresa tu fecha de ingreso"),
    ceso: z.boolean(),
    fechaCese: fechaOpcional(),
    seguro: seguroSchema,
  })
  .superRefine((d, ctx) => {
    if (d.ceso && !d.fechaCese) {
      ctx.addIssue({ code: "custom", path: ["fechaCese"], message: "Ingresa tu fecha de cese" });
    }
    if (d.ceso && d.fechaCese && d.fechaCese <= d.fechaIngreso) {
      ctx.addIssue({
        code: "custom",
        path: ["fechaCese"],
        message: "La fecha de cese debe ser posterior a la de ingreso",
      });
    }
  })
  .transform(
    (d): EntradaGratificacion => ({
      regimen: d.regimen,
      periodo: d.periodo,
      anio: d.anio,
      sueldoBasico: d.sueldoBasico,
      tieneAsignacionFamiliar: d.tieneAsignacionFamiliar,
      promedioHorasExtras: d.promedioHorasExtras,
      promedioComisiones: d.promedioComisiones,
      fechaIngreso: d.fechaIngreso,
      fechaCese: d.ceso ? d.fechaCese : undefined,
      seguro: d.seguro,
    })
  );

export type GratificacionFormValues = z.input<typeof gratificacionSchema>;
