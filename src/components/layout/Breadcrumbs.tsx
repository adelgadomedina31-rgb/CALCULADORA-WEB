import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

export interface Miga {
  etiqueta: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Miga[] }) {
  const todos: Miga[] = [{ etiqueta: "Inicio", href: "/" }, ...items];
  return (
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
  );
}
