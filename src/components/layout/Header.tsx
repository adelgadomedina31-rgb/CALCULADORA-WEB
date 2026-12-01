"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { IconBadge } from "@/components/shared/IconBadge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CALCULADORAS_DISPONIBLES } from "@/lib/contenido/calculadoras";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";

const ENLACES = [
  { href: "/guias", etiqueta: "Guías" },
  { href: "/calendario", etiqueta: "Calendario" },
];

export function Header() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const enCalculadora = CALCULADORAS_DISPONIBLES.some((c) => pathname === `/${c.slug}`);

  const claseEnlace = (activo: boolean) =>
    cn(
      "inline-flex h-10 items-center gap-1 rounded-md px-3 text-[15px] font-semibold transition-colors hover:bg-primary-soft hover:text-accent-foreground",
      activo ? "text-primary" : "text-slate-700"
    );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-lg supports-[backdrop-filter]:bg-white/65">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo conLema />

        <nav aria-label="Menú principal" className="hidden items-center gap-1 lg:flex">
          <Popover open={abierto} onOpenChange={setAbierto}>
            <PopoverTrigger asChild>
              <button type="button" className={claseEnlace(enCalculadora || pathname === "/calculadoras")}>
                Calculadoras
                <ChevronDown
                  className={cn("size-4 transition-transform", abierto && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-[380px] p-2">
              <ul className="grid gap-1">
                {CALCULADORAS_DISPONIBLES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${c.slug}`}
                      onClick={() => setAbierto(false)}
                      className="flex items-start gap-3 rounded-md p-2.5 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50"
                    >
                      <IconBadge icono={c.icono} color={c.color} tamano="sm" />
                      <span>
                        <span className="block text-sm font-semibold text-slate-900">{c.tituloCorto}</span>
                        <span className="block text-[13px] leading-snug text-muted-foreground">
                          {c.descripcion}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/calculadoras"
                onClick={() => setAbierto(false)}
                className="mt-1 flex items-center justify-between rounded-md bg-primary-soft px-3 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-emerald-100"
              >
                Ver todas las calculadoras
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </PopoverContent>
          </Popover>
          {ENLACES.map((e) => (
            <Link key={e.href} href={e.href} className={claseEnlace(pathname.startsWith(e.href))}>
              {e.etiqueta}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/calculadoras">Calcular ahora</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
