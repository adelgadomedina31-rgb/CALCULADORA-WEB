import { parsearMarkdown, partesNegrita } from "@/lib/markdown";

function TextoEnriquecido({ texto }: { texto: string }) {
  return (
    <>
      {partesNegrita(texto).map((p, i) =>
        p.negrita ? <strong key={i}>{p.texto}</strong> : <span key={i}>{p.texto}</span>
      )}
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
