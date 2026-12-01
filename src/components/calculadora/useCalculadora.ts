"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, type DefaultValues, type FieldValues, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { ResultadoCalculo } from "@/types";
import type { EstadoResultado } from "./ResultCard";

const PREFIJO = "arvi:calc:";

function leerGuardado(clave: string): Record<string, unknown> | null {
  try {
    const texto = window.localStorage.getItem(PREFIJO + clave);
    if (!texto) return null;
    const datos: unknown = JSON.parse(texto);
    if (datos && typeof datos === "object") {
      // JSON guarda NaN como null: lo volvemos a dejar vacío
      return Object.fromEntries(
        Object.entries(datos as Record<string, unknown>).map(([k, v]) => [k, v === null ? undefined : v])
      );
    }
  } catch {
    // localStorage bloqueado o dato corrupto: se ignora
  }
  return null;
}

function guardar(clave: string, valores: unknown) {
  try {
    window.localStorage.setItem(PREFIJO + clave, JSON.stringify(valores));
  } catch {
    // sin almacenamiento disponible: no pasa nada
  }
}

function borrar(clave: string) {
  try {
    window.localStorage.removeItem(PREFIJO + clave);
  } catch {
    // ignorar
  }
}

/**
 * Lógica común de las calculadoras: formulario con Zod, guardado en localStorage,
 * estados del resultado y desplazamiento al resultado en celular.
 */
export function useCalculadora<TEntrada extends FieldValues, TSalida>({
  esquema,
  valoresIniciales,
  clave,
  calcular,
}: {
  esquema: z.ZodType<TSalida, TEntrada>;
  valoresIniciales: DefaultValues<TEntrada>;
  clave: string;
  calcular: (datos: TSalida) => ResultadoCalculo;
}) {
  const form = useForm<TEntrada, unknown, TSalida>({
    resolver: zodResolver(esquema as never) as unknown as Resolver<TEntrada, unknown, TSalida>,
    defaultValues: valoresIniciales,
    mode: "onTouched",
  });
  const [estado, setEstado] = useState<EstadoResultado>({ fase: "vacio" });
  const refResultado = useRef<HTMLDivElement>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Recuperar datos guardados al cargar
  useEffect(() => {
    const guardado = leerGuardado(clave);
    if (guardado) {
      form.reset({ ...valoresIniciales, ...guardado } as DefaultValues<TEntrada>);
    }
    const desuscribir = form.subscribe({
      formState: { values: true },
      callback: ({ values }) => guardar(clave, values),
    });
    return () => {
      desuscribir();
      if (temporizador.current) clearTimeout(temporizador.current);
    };
    // Solo al montar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const procesar = useCallback((datos: TSalida) => {
    setEstado({ fase: "calculando" });
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() =>
        refResultado.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
    }
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => {
      try {
        setEstado({ fase: "listo", resultado: calcular(datos) });
      } catch {
        setEstado({
          fase: "error",
          mensaje: "No pudimos completar el cálculo. Revisa tus datos e inténtalo otra vez.",
        });
      }
    }, 550);
  }, [calcular]);

  // Se llama solo al enviar el formulario (nunca durante el render)
  const onSubmit = useCallback(
    (e?: React.BaseSyntheticEvent) => form.handleSubmit(procesar)(e),
    [form, procesar]
  );

  const limpiar = useCallback(() => {
    if (temporizador.current) clearTimeout(temporizador.current);
    form.reset(valoresIniciales);
    borrar(clave);
    setEstado({ fase: "vacio" });
  }, [form, valoresIniciales, clave]);

  return { form, estado, onSubmit, limpiar, refResultado };
}
