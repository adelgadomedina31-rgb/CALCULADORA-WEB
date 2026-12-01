import { LegalPage } from "@/components/content/LegalPage";
import { crearMetadata, SITIO } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Términos y condiciones",
  descripcion: `Términos y condiciones de uso de ${SITIO.nombre}.`,
  ruta: "/terminos",
});

export default function TerminosPage() {
  return (
    <LegalPage
      ruta="/terminos"
      titulo="Términos y condiciones"
      secciones={[
        { titulo: "1. Aceptación", texto: `Al usar ${SITIO.nombre} aceptas estos términos. Si no estás de acuerdo, te pedimos no usar el sitio.` },
        { titulo: "2. Uso de las calculadoras", texto: "Las calculadoras son herramientas gratuitas de referencia. Los resultados dependen de los datos que ingresas y de la normativa vigente." },
        { titulo: "3. Responsabilidad", texto: "Los cálculos son referenciales y no constituyen asesoría legal, contable ni tributaria. No nos hacemos responsables por decisiones tomadas con base en ellos." },
        { titulo: "4. Servicios de pago", texto: "Más adelante se ofrecerán reportes detallados de pago. Sus condiciones se publicarán antes de su lanzamiento." },
        { titulo: "5. Cambios", texto: "Podemos actualizar estos términos. La fecha de la última actualización figura en esta página." },
      ]}
    />
  );
}
