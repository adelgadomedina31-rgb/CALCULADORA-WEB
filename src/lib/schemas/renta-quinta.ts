import { z } from "zod";
import type { EntradaRentaQuinta } from "@/types";
import { montoCeroOMas, montoRequerido } from "./comunes";

export const rentaQuintaSchema = z
  .object({
    sueldoMensual: montoRequerido("Ingresa tu sueldo mensual", "Ingresa un sueldo mayor a cero"),
    mesActual: z
      .string({ error: "Elige el mes" })
      .regex(/^(1[0-2]|[1-9])$/, "Elige el mes")
      .transform(Number),
    gratificacionesAnio: montoCeroOMas("Ingresa tus gratificaciones del año (o 0)"),
    otrosIngresosAnio: montoCeroOMas("Ingresa otros ingresos (o 0)"),
    retencionesPrevias: montoCeroOMas("Ingresa tus retenciones previas (o 0)"),
  })
  .transform((d): EntradaRentaQuinta => d);

export type RentaQuintaFormValues = z.input<typeof rentaQuintaSchema>;
