import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { RentaQuintaForm } from "@/components/forms/RentaQuintaForm";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de renta de 5ta categoría 2026",
  descripcion: "Calcula la retención mensual de impuesto a la renta de 5ta categoría con la UIT 2026.",
  ruta: "/renta-quinta",
  imagenPropia: true,
  palabrasClave: obtenerCalculadora("renta-quinta").palabrasClave,
});

export default function Page() {
  return (
    <CalculatorLayout slug="renta-quinta">
      <RentaQuintaForm />
    </CalculatorLayout>
  );
}
