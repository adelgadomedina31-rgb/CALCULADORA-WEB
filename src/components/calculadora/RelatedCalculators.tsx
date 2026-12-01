import { CalculatorCard } from "@/components/shared/CalculatorCard";
import { obtenerCalculadora, RELACIONADAS } from "@/lib/contenido/calculadoras";

export function RelatedCalculators({ slug }: { slug: string }) {
  const relacionadas = (RELACIONADAS[slug] ?? []).map(obtenerCalculadora);
  if (relacionadas.length === 0) return null;
  return (
    <section aria-labelledby="relacionadas">
      <h2 id="relacionadas" className="mb-4 text-xl">
        Otras calculadoras
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {relacionadas.map((c) => (
          <li key={c.slug}>
            <CalculatorCard calc={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}
