import { z } from "zod";
import type { EntradaLiquidacion } from "@/types";
import { fechaOpcional, fechaRequerida, montoRequerido, regimenSchema, seguroSchema } from "./comunes";

export const liquidacionSchema = z
  .object({
    regimen: regimenSchema,
    fechaIngreso: fechaRequerida("Ingresa tu fecha de ingreso"),
    fechaCese: fechaRequerida("Ingresa tu fecha de cese"),
    motivo: z.enum(["renuncia", "despido_arbitrario", "fin_contrato", "mutuo_acuerdo"], {
      error: "Elige el motivo de cese",
    }),
    tipoContrato: z.enum(["indeterminado", "plazo_fijo"]),
    fechaFinContrato: fechaOpcional(),
    sueldoBasico: montoRequerido("Ingresa tu sueldo", "Ingresa un sueldo mayor a cero"),
    tieneAsignacionFamiliar: z.boolean(),
    diasVacacionesPendientes: z.preprocess(
      (v) => (v === "" || (typeof v === "number" && Number.isNaN(v)) ? 0 : v),
      z.number().int("Ingresa un número entero de días").min(0, "No puede ser negativo").max(365, "Revisa los días pendientes")
    ),
    seguro: seguroSchema,
  })
  .superRefine((d, ctx) => {
    if (d.fechaCese <= d.fechaIngreso) {
      ctx.addIssue({
        code: "custom",
        path: ["fechaCese"],
        message: "La fecha de cese debe ser posterior a la de ingreso",
      });
    }
    if (d.tipoContrato === "plazo_fijo") {
      if (!d.fechaFinContrato) {
        ctx.addIssue({ code: "custom", path: ["fechaFinContrato"], message: "Ingresa la fecha de fin de tu contrato" });
      } else if (d.fechaFinContrato < d.fechaCese) {
        ctx.addIssue({
          code: "custom",
          path: ["fechaFinContrato"],
          message: "El fin del contrato no puede ser anterior a la fecha de cese",
        });
      }
    }
  })
  .transform(
    (d): EntradaLiquidacion => ({
      ...d,
      fechaFinContrato: d.tipoContrato === "plazo_fijo" ? d.fechaFinContrato : undefined,
    })
  );

export type LiquidacionFormValues = z.input<typeof liquidacionSchema>;
