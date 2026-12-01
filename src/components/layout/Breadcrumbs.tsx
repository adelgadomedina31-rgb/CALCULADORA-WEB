import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { schemaMigas } from "@/lib/schema";

export interface Miga {
  etiqueta: string;
  href?: string;
}

/** Migas de pan. Con `rutaActual` también genera los datos estructurados para Google. */
export function Breadcrumbs({ items, rutaActual }: { items: Miga[]; rutaActual?: string }) {
  const todos: Miga[] = [{ etiqueta: "Inicio", href: "/" }, ...items];
  const schema = rutaActual
    ? schemaMigas(items.map((it, i) => ({ etiqueta: it.etiqueta, ruta: i === items.length - 1 ? rutaActual : (it.href ?? rutaActual) })))
    : null;
  return (
    <>
    {schema && <JsonLd datos={schema} />}
    <nav aria-label="Ruta de navegación" className="mb-5 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        {todos.map((item, i) => {
          const ultimo = i === todos.length - 1;
          return (
            <li key={item.etiqueta} className="flex items-center gap-1.5">
              {item.href && !ultimo ? (
                <Link href={item.href} className="inline-flex items-center gap-1 rounded hover:text-primary">
                  {i === 0 && <House className="size-3.5" aria-hidden="true" />}
                  {item.etiqueta}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-foreground">
                  {item.etiqueta}
                </span>
              )}
              {!ultimo && <ChevronRight className="size-3.5 text-slate-400" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
    </>
  );
}
