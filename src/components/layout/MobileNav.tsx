"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, CalendarDays, Menu, MessageCircle } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { IconBadge } from "@/components/shared/IconBadge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { cn } from "@/lib/utils";

const RECURSOS = [
  { href: "/guias", etiqueta: "Guías", icono: BookOpen },
  { href: "/calendario", etiqueta: "Calendario de pagos", icono: CalendarDays },
  { href: "/contacto", etiqueta: "Contacto", icono: MessageCircle },
];

export function MobileNav() {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();
  const cerrar = () => setAbierto(false);

  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 overflow-y-auto">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="sr-only">Menú</SheetTitle>
          <SheetDescription className="sr-only">Navegación principal del sitio</SheetDescription>
          <div onClick={cerrar}>
            <Logo />
          </div>
        </SheetHeader>

        <nav aria-label="Menú de celular" className="flex flex-col gap-6 px-5 py-5">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Calculadoras
            </p>
            <ul className="grid gap-1">
              {CALCULADORAS_DISPONIBLES.map((c) => {
                const activo = pathname === `/${c.slug}`;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/${c.slug}`}
                      onClick={cerrar}
                      aria-current={activo ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg p-2 text-[15px] font-semibold transition-colors hover:bg-slate-50",
                        activo && "bg-primary-soft text-accent-foreground"
                      )}
                    >
                      <IconBadge icono={c.icono} color={c.color} tamano="sm" />
                      {c.tituloCorto}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Recursos
            </p>
            <ul className="grid gap-1">
              {RECURSOS.map(({ href, etiqueta, icono: Icono }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={cerrar}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold transition-colors hover:bg-slate-50",
                      pathname.startsWith(href) && "bg-primary-soft text-accent-foreground"
                    )}
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <Icono className="size-[18px]" aria-hidden="true" />
                    </span>
                    {etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Button asChild size="lg" className="w-full">
            <Link href="/calculadoras" onClick={cerrar}>
              Calcular ahora
            </Link>
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
