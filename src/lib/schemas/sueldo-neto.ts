import { z } from "zod";
import type { EntradaSueldoNeto } from "@/types";
import { montoOpcional, montoRequerido } from "./comunes";

export const sueldoNetoSchema = z
  .object({
    sueldoBasico: montoRequerido("Ingresa tu sueldo bruto", "Ingresa un sueldo mayor a cero"),
    tieneAsignacionFamiliar: z.boolean(),
    promedioOtrosIngresos: montoOpcional(),
    sistemaPensiones: z.enum(["onp", "afp"]),
    afp: z.enum(["habitat", "integra", "prima", "profuturo"]).optional(),
    tipoComision: z.enum(["flujo", "mixta"]),
  })
  .superRefine((d, ctx) => {
    if (d.sistemaPensiones === "afp" && !d.afp) {
      ctx.addIssue({ code: "custom", path: ["afp"], message: "Elige tu AFP" });
    }
  })
  .transform(
    (d): EntradaSueldoNeto => ({
      sueldoBasico: d.sueldoBasico,
      tieneAsignacionFamiliar: d.tieneAsignacionFamiliar,
      promedioComisiones: d.promedioOtrosIngresos,
      sistemaPensiones: d.sistemaPensiones,
      afp: d.sistemaPensiones === "afp" ? d.afp : undefined,
      comisionMixta: d.sistemaPensiones === "afp" && d.tipoComision === "mixta",
    })
  );

export type SueldoNetoFormValues = z.input<typeof sueldoNetoSchema>;
