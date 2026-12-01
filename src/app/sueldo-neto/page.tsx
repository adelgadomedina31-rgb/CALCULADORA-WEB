import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { SueldoNetoForm } from "@/components/forms/SueldoNetoForm";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de sueldo neto 2026",
  descripcion: "Descubre tu sueldo neto en Perú después de AFP u ONP y la retención de renta de 5ta categoría.",
  ruta: "/sueldo-neto",
  imagenPropia: true,
  palabrasClave: obtenerCalculadora("sueldo-neto").palabrasClave,
});

export default function Page() {
  return (
    <CalculatorLayout slug="sueldo-neto">
      <SueldoNetoForm />
    </CalculatorLayout>
  );
}
