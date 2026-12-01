"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, Send } from "lucide-react";

import { FormField } from "@/components/calculadora/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactoSchema, type ContactoFormValues } from "@/lib/schemas/contacto";

export function ContactoForm() {
  const [enviado, setEnviado] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactoFormValues>({
    resolver: zodResolver(contactoSchema),
    defaultValues: { nombre: "", correo: "", mensaje: "" },
    mode: "onTouched",
  });

  // Etapa 1: solo muestra el aviso de enviado (no se envía a ningún servidor).
  const onSubmit = handleSubmit(async () => {
    await new Promise((r) => setTimeout(r, 600));
    setEnviado(true);
    reset();
  });

  if (enviado) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center shadow-sm">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <p className="font-heading text-xl font-bold">¡Mensaje enviado!</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Gracias por escribirnos. Te responderemos lo antes posible a tu correo.
        </p>
        <Button variant="outline" onClick={() => setEnviado(false)}>
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="nombre" etiqueta="Nombre" error={errors.nombre?.message}>
          {(a) => <Input {...a} autoComplete="name" placeholder="Tu nombre" {...register("nombre")} />}
        </FormField>
        <FormField id="correo" etiqueta="Correo electrónico" error={errors.correo?.message}>
          {(a) => <Input {...a} type="email" autoComplete="email" placeholder="tucorreo@ejemplo.com" {...register("correo")} />}
        </FormField>
      </div>
      <FormField id="mensaje" etiqueta="Mensaje" error={errors.mensaje?.message}>
        {(a) => <Textarea {...a} rows={5} placeholder="¿En qué te podemos ayudar?" {...register("mensaje")} />}
      </FormField>
      <Button type="submit" size="lg" disabled={isSubmitting} className="sm:justify-self-end">
        <Send aria-hidden="true" />
        {isSubmitting ? "Enviando…" : "Enviar mensaje"}
      </Button>
    </form>
  );
}
