import { Sigma } from "lucide-react";

export function FormulaBlock({
  titulo,
  expresion,
  nota,
}: {
  titulo: string;
  expresion: string;
  nota?: string;
}) {
  return (
    <div className="rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 sm:p-5">
      <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-700 uppercase">
        <Sigma className="size-4" aria-hidden="true" />
        {titulo}
      </p>
      <p className="font-heading text-base font-bold text-slate-900 sm:text-lg">{expresion}</p>
      {nota && <p className="mt-2 text-sm text-muted-foreground">{nota}</p>}
    </div>
  );
}
