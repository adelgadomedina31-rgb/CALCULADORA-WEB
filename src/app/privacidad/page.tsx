import { LegalPage } from "@/components/content/LegalPage";
import { crearMetadata, SITIO } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Política de privacidad",
  descripcion: `Cómo ${SITIO.nombre} trata tus datos personales.`,
  ruta: "/privacidad",
});

export default function PrivacidadPage() {
  return (
    <LegalPage
      ruta="/privacidad"
      titulo="Política de privacidad"
      secciones={[
        { titulo: "1. Datos de las calculadoras", texto: "Los datos que ingresas en las calculadoras se procesan en tu navegador y no se envían a nuestros servidores. Se guardan en tu dispositivo para que no los pierdas al recargar." },
        { titulo: "2. Formulario de contacto", texto: "Si nos escribes, usaremos tu nombre y correo solo para responderte." },
        { titulo: "3. Cookies y anuncios", texto: "En el futuro podremos mostrar anuncios y usar cookies de medición. Lo informaremos en esta página." },
        { titulo: "4. Tus derechos", texto: "Puedes solicitar el acceso, rectificación o eliminación de tus datos conforme a la Ley 29733 de Protección de Datos Personales." },
      ]}
    />
  );
}
