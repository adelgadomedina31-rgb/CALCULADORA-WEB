import { z } from "zod";

export const contactoSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre"),
  correo: z.string().trim().pipe(z.email("Ingresa un correo válido")),
  mensaje: z.string().trim().min(10, "Escribe un mensaje de al menos 10 caracteres").max(2000, "El mensaje es muy largo"),
});

export type ContactoFormValues = z.input<typeof contactoSchema>;
