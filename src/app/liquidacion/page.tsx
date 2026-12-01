import { CalculatorLayout } from "@/components/calculadora/CalculatorLayout";
import { LiquidacionForm } from "@/components/forms/LiquidacionForm";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { crearMetadata } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Calculadora de liquidación de beneficios sociales",
  descripcion: "Calcula tu liquidación al renunciar o ser despedido: CTS trunca, gratificación trunca, vacaciones e indemnización.",
  ruta: "/liquidacion",
  imagenPropia: true,
  palabrasClave: obtenerCalculadora("liquidacion").palabrasClave,
});

export default function Page() {
  return (
    <CalculatorLayout slug="liquidacion">
      <LiquidacionForm />
    </CalculatorLayout>
  );
}
