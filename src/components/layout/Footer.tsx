import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { ACTUALIZADO_AL, PARAMETROS } from "@/lib/parametros/parametros";
import { formatearFecha } from "@/lib/format";
import { SITIO } from "@/lib/seo";
import { Container } from "./Container";

const COLUMNAS = [
  {
    titulo: "Calculadoras",
    enlaces: CALCULADORAS_DISPONIBLES.map((c) => ({ href: `/${c.slug}`, etiqueta: c.tituloCorto })),
  },
  {
    titulo: "Recursos",
    enlaces: [
      { href: "/guias", etiqueta: "Guías" },
      { href: "/calendario", etiqueta: "Calendario" },
      { href: "/parametros", etiqueta: "Valores vigentes" },
      { href: "/contacto", etiqueta: "Contacto" },
    ],
  },
  {
    titulo: "Legal",
    enlaces: [
      { href: "/terminos", etiqueta: "Términos y condiciones" },
      { href: "/privacidad", etiqueta: "Política de privacidad" },
      { href: "/aviso-legal", etiqueta: "Aviso legal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-16">
        <div className="max-w-xs">
          <Logo conLema />
          <p className="mt-4 text-sm text-muted-foreground">{SITIO.lema}</p>
          <p className="mt-4 inline-flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Cálculos referenciales. No reemplazan la asesoría de un abogado o contador.
          </p>
        </div>
        {COLUMNAS.map((col) => (
          <nav key={col.titulo} aria-label={col.titulo}>
            <h2 className="mb-3 font-heading text-sm font-bold text-slate-900">{col.titulo}</h2>
            <ul className="grid gap-2">
              {col.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="text-sm text-slate-600 transition-colors hover:text-primary">
                    {e.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t">
        <Container className="flex flex-col gap-1 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {PARAMETROS.anio} {SITIO.nombre} · Parámetros actualizados al {formatearFecha(ACTUALIZADO_AL)}
          </p>
          <p>Hecho en Perú 🇵🇪</p>
        </Container>
      </div>
    </footer>
  );
}
