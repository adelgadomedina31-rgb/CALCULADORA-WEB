import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { PreguntaFrecuente } from "@/types";

export function FaqAccordion({ preguntas }: { preguntas: PreguntaFrecuente[] }) {
  return (
    <div className="rounded-lg border bg-card px-5 shadow-sm sm:px-6">
      <Accordion type="single" collapsible>
        {preguntas.map((p, i) => (
          <AccordionItem key={p.pregunta} value={`p-${i}`}>
            <AccordionTrigger>{p.pregunta}</AccordionTrigger>
            <AccordionContent>{p.respuesta}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
