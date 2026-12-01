import { createElement } from "react";
import {
  Calculator,
  FileText,
  Gift,
  PiggyBank,
  Receipt,
  Scale,
  Sun,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/** Mapa de nombres de ícono (guardados como texto en el catálogo) a componentes lucide. */
const ICONOS: Record<string, LucideIcon> = {
  Gift,
  PiggyBank,
  FileText,
  Wallet,
  Receipt,
  Sun,
  TrendingUp,
  Scale,
};

export function obtenerIcono(nombre: string): LucideIcon {
  return ICONOS[nombre] ?? Calculator;
}

/** Dibuja el ícono de una calculadora a partir de su nombre. */
export function CalcIcon({ nombre, className }: { nombre: string; className?: string }) {
  return createElement(obtenerIcono(nombre), { className, "aria-hidden": true });
}
