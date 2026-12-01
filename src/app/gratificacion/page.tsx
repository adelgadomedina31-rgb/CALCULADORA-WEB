import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { GratificacionForm } from "@/components/forms/GratificacionForm";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de gratificación 2026",
  descripcion: "Calcula gratis tu gratificación de julio o diciembre 2026 con la bonificación extraordinaria. Régimen general, pequeña y microempresa.",
  ruta: "/gratificacion",
});

export default function Page() {
  return (
    <CalculatorLayout slug="gratificacion">
      <GratificacionForm />
    </CalculatorLayout>
  );
}
