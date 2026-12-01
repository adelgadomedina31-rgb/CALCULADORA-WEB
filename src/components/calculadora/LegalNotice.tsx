import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function LegalNotice({ className, compacto = false }: { className?: string; compacto?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-slate-600",
        compacto ? "text-xs" : "rounded-lg border bg-white p-4 text-sm shadow-sm",
        className
      )}
    >
      <ShieldAlert className={cn("shrink-0 text-slate-400", compacto ? "mt-px size-4" : "mt-0.5 size-5")} aria-hidden="true" />
      <span>
        <strong className="font-semibold text-slate-800">Cálculo referencial.</strong> No reemplaza la
        asesoría de un abogado o contador.
      </span>
    </p>
  );
}
