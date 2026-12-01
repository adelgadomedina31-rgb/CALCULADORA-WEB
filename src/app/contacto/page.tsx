import { Mail, MessageCircle } from "lucide-react";

import { ContactoForm } from "@/components/forms/ContactoForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Button } from "@/components/ui/button";
import { crearMetadata, SITIO } from "@/lib/seo";

export const metadata = crearMetadata({
  titulo: "Contacto",
  descripcion: `Escríbenos para dudas o sugerencias sobre las calculadoras de ${SITIO.nombre}.`,
  ruta: "/contacto",
});

export default function ContactoPage() {
  const mensaje = encodeURIComponent(`Hola ${SITIO.nombre}, tengo una consulta:`);
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ etiqueta: "Contacto" }]} rutaActual="/contacto" />
      <SectionTitle as="h1" titulo="Contáctanos" subtitulo="¿Tienes dudas o sugerencias? Nos encantará leerte." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
        <ContactoForm />
        <div className="grid content-start gap-4">
          <div className="rounded-xl border bg-gradient-to-br from-[#e9fbef] to-white p-6 shadow-sm">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#25D366] text-white">
              <MessageCircle className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-4 font-heading text-lg font-bold">¿Prefieres WhatsApp?</p>
            <p className="mt-1 text-sm text-slate-600">Respondemos de lunes a viernes.</p>
            <Button asChild variant="whatsapp" size="lg" className="mt-5 w-full">
              <a href={`https://wa.me/${SITIO.whatsapp}?text=${mensaje}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                Escríbenos por WhatsApp
              </a>
            </Button>
          </div>
          <div className="flex items-center gap-3 rounded-xl border bg-white p-5 text-sm shadow-sm">
            <Mail className="size-5 text-primary" aria-hidden="true" />
            <span>
              También puedes escribirnos a <strong className="font-semibold">{SITIO.correo}</strong>
            </span>
          </div>
        </div>
      </div>
    </Container>
  );
}
