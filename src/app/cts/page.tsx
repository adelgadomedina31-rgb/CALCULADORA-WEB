import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { CtsForm } from "@/components/forms/CtsForm";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de CTS 2026",
  descripcion: "Calcula cuánto te deben depositar de CTS en mayo o noviembre 2026. Gratis y al instante.",
  ruta: "/cts",
  imagenPropia: true,
  palabrasClave: obtenerCalculadora("cts").palabrasClave,
});

export default function Page() {
  return (
    <CalculatorLayout slug="cts">
      <CtsForm />
    </CalculatorLayout>
  );
}
