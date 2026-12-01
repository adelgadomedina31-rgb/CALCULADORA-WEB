import { LegalPage } from "@/components/content/LegalPage";
import { crearMetadata, SITIO } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Aviso legal",
  descripcion: `Aviso legal de ${SITIO.nombre}: alcance de los cálculos referenciales.`,
  ruta: "/aviso-legal",
});

export default function AvisoLegalPage() {
  return (
    <LegalPage
      ruta="/aviso-legal"
      titulo="Aviso legal"
      secciones={[
        { titulo: "Cálculos referenciales", texto: "Todos los resultados de este sitio son referenciales. No reemplazan la asesoría de un abogado o contador." },
        { titulo: "Fuentes", texto: "Los valores legales (RMV, UIT, tasas) se toman de normas publicadas en el diario oficial El Peruano, SUNAT y el Ministerio de Trabajo." },
        { titulo: "Alcance", texto: "Las calculadoras aplican al régimen laboral privado: régimen general, pequeña empresa y microempresa." },
      ]}
    />
  );
}
