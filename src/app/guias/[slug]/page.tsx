import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, ListTree, RefreshCw } from "lucide-react";

import { GuideCard } from "@/components/content/GuideCard";
import { MarkdownContent } from "@/components/content/MarkdownContent";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { IconBadge } from "@/components/shared/IconBadge";
import { JsonLd } from "@/components/shared/JsonLd";
import { Button } from "@/components/ui/button";
import { obtenerCalculadora } from "@/lib/contenido/calculadoras";
import { CATEGORIAS_GUIA, GUIAS, guiasRelacionadas, obtenerGuia } from "@/lib/contenido/guias";
import { formatearFecha } from "@/lib/format";
import { parsearMarkdown } from "@/lib/markdown";
import { schemaArticulo } from "@/lib/schema";
import { crearMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

// Solo existen las guías del catálogo; cualquier otra ruta muestra la página 404.
export const dynamicParams = false;

export async function generateMetadata(props: PageProps<"/guias/[slug]">) {
  const { slug } = await props.params;
  const guia = obtenerGuia(slug);
  if (!guia) return {};
  return crearMetadata({
    titulo: guia.titulo,
    descripcion: guia.resumen,
    ruta: `/guias/${guia.slug}`,
    tipo: "article",
    publicado: guia.fechaPublicacion,
    modificado: guia.fechaActualizacion,
    imagenPropia: true,
  });
}

export default async function GuiaPage(props: PageProps<"/guias/[slug]">) {
  const { slug } = await props.params;
  const guia = obtenerGuia(slug);
  if (!guia) notFound();

  const cat = CATEGORIAS_GUIA[guia.categoria];
  const indice = parsearMarkdown(guia.contenido).filter((b) => b.tipo === "h2");
  const relacionadas = guiasRelacionadas(guia, 3);
  const calc = guia.calculadoraRelacionada ? obtenerCalculadora(guia.calculadoraRelacionada) : null;

  const tarjetaCalcular = calc && (
    <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
      <IconBadge icono={calc.icono} color={calc.color} />
      <p className="mt-3 font-heading text-lg font-bold">Calcula ahora</p>
      <p className="mt-1 text-sm text-slate-600">{calc.descripcion}</p>
      <Button asChild className="mt-4 w-full">
        <Link href={`/${calc.slug}`}>
          Ir a la calculadora
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );

  return (
    <Container className="py-8 sm:py-12">
      <JsonLd datos={schemaArticulo(guia)} />
      <Breadcrumbs
        items={[{ etiqueta: "Guías", href: "/guias" }, { etiqueta: guia.titulo }]}
        rutaActual={`/guias/${guia.slug}`}
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article>
          <header className="mb-8 max-w-[70ch]">
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", cat.clase)}>{cat.etiqueta}</span>
            <h1 className="mt-3 text-[1.75rem] text-slate-900 sm:text-4xl">{guia.titulo}</h1>
            <p className="mt-3 text-lg text-slate-600">{guia.resumen}</p>
            <p className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />
                <time dateTime={guia.fechaPublicacion}>{formatearFecha(guia.fechaPublicacion)}</time>
              </span>
              {guia.fechaActualizacion && guia.fechaActualizacion !== guia.fechaPublicacion && (
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="size-4" aria-hidden="true" />
                  Actualizado el <time dateTime={guia.fechaActualizacion}>{formatearFecha(guia.fechaActualizacion)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {guia.minutosLectura} min de lectura
              </span>
            </p>
          </header>
          <MarkdownContent contenido={guia.contenido} />
          <div className="mt-10 max-w-[70ch] lg:hidden">{tarjetaCalcular}</div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 grid gap-5">
            {indice.length > 0 && (
              <nav aria-label="Índice de la guía" className="rounded-xl border bg-white p-5 shadow-sm">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold">
                  <ListTree className="size-4 text-primary" aria-hidden="true" />
                  En esta guía
                </p>
                <ul className="grid gap-2 text-sm">
                  {indice.map((h) =>
                    h.tipo === "h2" ? (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-slate-600 hover:text-primary">
                          {h.texto}
                        </a>
                      </li>
                    ) : null
                  )}
                </ul>
              </nav>
            )}
            {tarjetaCalcular}
          </div>
        </aside>
      </div>

      {relacionadas.length > 0 && (
        <section aria-labelledby="guias-relacionadas" className="mt-16 border-t pt-10">
          <h2 id="guias-relacionadas" className="mb-5 text-2xl">
            Sigue leyendo
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((g) => (
              <li key={g.slug}>
                <GuideCard guia={g} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </Container>
  );
}
