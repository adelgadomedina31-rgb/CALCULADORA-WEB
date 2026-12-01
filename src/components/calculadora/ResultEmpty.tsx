import { Calculator } from "lucide-react";

export function ResultEmpty() {
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="relative mb-5" aria-hidden="true">
        <div className="absolute inset-0 -m-3 rounded-full bg-emerald-100/70 blur-md" />
        <div className="relative flex size-20 items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300 bg-white">
          <Calculator className="size-9 text-emerald-500" />
        </div>
        <span className="absolute -top-2 -right-3 rounded-md bg-amber-400 px-1.5 text-xs font-bold text-amber-950 shadow-sm">
          S/
        </span>
      </div>
      <p className="font-heading text-lg font-bold text-slate-900">Tu resultado aparecerá aquí</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">
        Completa los datos para ver tu resultado.
      </p>
    </div>
  );
}
