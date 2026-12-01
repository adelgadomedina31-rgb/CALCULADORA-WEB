import { CalculatorCard } from "@/components/shared/CalculatorCard";
import type { CalculadoraMeta } from "@/types";

export function CalculatorGrid({ calculadoras }: { calculadoras: CalculadoraMeta[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {calculadoras.map((c) => (
        <li key={c.slug}>
          <CalculatorCard calc={c} />
        </li>
      ))}
    </ul>
  );
}
