import { useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITIO } from "@/lib/seo";

/** Ícono de ARVI: una "A" que sube (crecimiento) con un signo igual (cálculo). */
export function LogoMark({ className }: { className?: string }) {
  const gradId = `arvi-grad-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("size-9 shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#10B981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradId})`} />
      <path
        d="M10 29 L20 11 L30 29"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 22.2 H24 M17.6 26 H22.4" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="31" cy="9.5" r="3.6" fill="#F59E0B" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

export function Logo({
  className,
  conLema = false,
}: {
  className?: string;
  conLema?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5 rounded-lg", className)}
      aria-label={`${SITIO.nombre}, ir al inicio`}
    >
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.4rem] font-extrabold tracking-tight text-slate-900">
          AR<span className="text-primary">VI</span>
        </span>
        {conLema && (
          <span className="mt-1 text-[0.68rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            Calculadoras laborales
          </span>
        )}
      </span>
    </Link>
  );
}
