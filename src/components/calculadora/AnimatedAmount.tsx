"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { formatearMonto } from "@/lib/format";

/** Monto con animación de conteo (respeta prefers-reduced-motion). */
export function AnimatedAmount({ valor, className }: { valor: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducir = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducir) {
      el.textContent = formatearMonto(valor);
      return;
    }
    const controles = animate(0, valor, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = formatearMonto(v);
      },
    });
    return () => controles.stop();
  }, [valor, reducir]);

  return (
    <span ref={ref} className={className}>
      {formatearMonto(valor)}
    </span>
  );
}
