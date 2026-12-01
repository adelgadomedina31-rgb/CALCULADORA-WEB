import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { CtsForm } from "@/components/forms/CtsForm";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de CTS 2026",
  descripcion: "Calcula cuánto te deben depositar de CTS en mayo o noviembre 2026. Gratis y al instante.",
  ruta: "/cts",
});

export default function Page() {
  return (
    <CalculatorLayout slug="cts">
      <CtsForm />
    </CalculatorLayout>
  );
}
