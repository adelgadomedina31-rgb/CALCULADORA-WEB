import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { SueldoNetoForm } from "@/components/forms/SueldoNetoForm";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de sueldo neto 2026",
  descripcion: "Descubre tu sueldo neto en Perú después de AFP u ONP y la retención de renta de 5ta categoría.",
  ruta: "/sueldo-neto",
});

export default function Page() {
  return (
    <CalculatorLayout slug="sueldo-neto">
      <SueldoNetoForm />
    </CalculatorLayout>
  );
}
