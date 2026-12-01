"use client";

import { useSyncExternalStore } from "react";
import { hoyIso } from "@/lib/calculos/utils";

const suscribir = () => () => {};

/**
 * Fecha de hoy ('aaaa-mm-dd') solo en el navegador.
 * En el servidor devuelve null para evitar diferencias al hidratar.
 */
export function useHoy(): string | null {
  return useSyncExternalStore(suscribir, hoyIso, () => null);
}
