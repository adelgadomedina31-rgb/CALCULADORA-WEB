"use client";

import { useCallback, useSyncExternalStore } from "react";
import { BookOpenText, Calculator, CircleHelp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PESTANAS = [
  { valor: "calcular", etiqueta: "Calcular", icono: Calculator },
  { valor: "como-se-calcula", etiqueta: "Cómo se calcula", icono: BookOpenText },
  { valor: "preguntas", etiqueta: "Preguntas", icono: CircleHelp },
] as const;

type Pestana = (typeof PESTANAS)[number]["valor"];
const EVENTO = "arvi:tab";

function leerPestana(): Pestana {
  const tab = new URLSearchParams(window.location.search).get("tab");
  return PESTANAS.some((p) => p.valor === tab) ? (tab as Pestana) : "calcular";
}

function suscribir(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENTO, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENTO, cb);
  };
}

/** Pestañas Calcular / Cómo se calcula / Preguntas. La activa se refleja en la URL (?tab=...). */
export function CalculatorTabs({
  calcular,
  comoSeCalcula,
  preguntas,
}: {
  calcular: React.ReactNode;
  comoSeCalcula: React.ReactNode;
  preguntas: React.ReactNode;
}) {
  const activa = useSyncExternalStore(suscribir, leerPestana, () => "calcular" as Pestana);

  const cambiar = useCallback((valor: string) => {
    const url = new URL(window.location.href);
    if (valor === "calcular") url.searchParams.delete("tab");
    else url.searchParams.set("tab", valor);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENTO));
  }, []);

  const contenido: Record<Pestana, React.ReactNode> = {
    calcular,
    "como-se-calcula": comoSeCalcula,
    preguntas,
  };

  return (
    <Tabs value={activa} onValueChange={cambiar} className="gap-6">
      <TabsList className="w-full sm:w-fit">
        {PESTANAS.map(({ valor, etiqueta, icono: Icono }) => (
          <TabsTrigger key={valor} value={valor} className="px-2.5 text-[13px] sm:px-4 sm:text-sm">
            <Icono className="hidden sm:block" aria-hidden="true" />
            {etiqueta}
          </TabsTrigger>
        ))}
      </TabsList>
      {PESTANAS.map(({ valor }) => (
        <TabsContent
          key={valor}
          value={valor}
          forceMount
          className="data-[state=inactive]:hidden data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-2 data-[state=active]:duration-300"
        >
          {contenido[valor]}
        </TabsContent>
      ))}
    </Tabs>
  );
}
