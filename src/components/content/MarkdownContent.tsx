import Link from "next/link";
import { parsearMarkdown, partesTexto } from "@/lib/markdown";

function TextoEnriquecido({ texto }: { texto: string }) {
  return (
    <>
      {partesTexto(texto).map((p, i) => {
        if (p.tipo === "negrita") return <strong key={i}>{p.texto}</strong>;
        if (p.tipo === "enlace")
          return p.href.startsWith("/") ? (
            <Link key={i} href={p.href} className="font-medium text-primary underline underline-offset-4 hover:no-underline">
              {p.texto}
            </Link>
          ) : (
            <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">
              {p.texto}
            </a>
          );
        return <span key={i}>{p.texto}</span>;
      })}
    </>
  );
}

export function MarkdownContent({ contenido }: { contenido: string }) {
  const bloques = parsearMarkdown(contenido);
  return (
    <div className="prose-guia">
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case "h2":
            return (
              <h2 key={i} id={b.id}>
                {b.texto}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} id={b.id}>
                {b.texto}
              </h3>
            );
          case "tabla":
            return (
              <div key={i} className="my-5 overflow-x-auto rounded-lg border">
                <table className="w-full text-[15px]">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      {b.encabezado.map((c, j) => (
                        <th key={j} scope="col" className="px-4 py-2.5 font-semibold text-slate-900">
                          <TextoEnriquecido texto={c} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {b.filas.map((fila, j) => (
                      <tr key={j}>
                        {fila.map((c, k) => (
                          <td key={k} className="px-4 py-2.5 text-slate-700 tabular-nums">
                            <TextoEnriquecido texto={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "cita":
            return (
              <blockquote key={i}>
                <TextoEnriquecido texto={b.texto} />
              </blockquote>
            );
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <TextoEnriquecido texto={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <TextoEnriquecido texto={it} />
                  </li>
                ))}
              </ol>
            );
          default:
            return (
              <p key={i}>
                <TextoEnriquecido texto={b.texto} />
              </p>
            );
        }
      })}
    </div>
  );
}
