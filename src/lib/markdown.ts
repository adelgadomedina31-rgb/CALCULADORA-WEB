// Conversor mínimo de Markdown a bloques (sin librerías externas).
// Soporta: ## títulos, ### subtítulos, listas (- y 1.), citas (>), **negrita** y párrafos.

export type BloqueMd =
  | { tipo: "h2"; texto: string; id: string }
  | { tipo: "h3"; texto: string; id: string }
  | { tipo: "p"; texto: string }
  | { tipo: "cita"; texto: string }
  | { tipo: "ul"; items: string[] }
  | { tipo: "ol"; items: string[] };

export function slugificar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function parsearMarkdown(md: string): BloqueMd[] {
  const bloques: BloqueMd[] = [];
  const lineas = md.split("\n");
  let i = 0;
  while (i < lineas.length) {
    const linea = lineas[i].trim();
    if (!linea) {
      i++;
      continue;
    }
    if (linea.startsWith("### ")) {
      const texto = linea.slice(4);
      bloques.push({ tipo: "h3", texto, id: slugificar(texto) });
      i++;
    } else if (linea.startsWith("## ")) {
      const texto = linea.slice(3);
      bloques.push({ tipo: "h2", texto, id: slugificar(texto) });
      i++;
    } else if (linea.startsWith("> ")) {
      bloques.push({ tipo: "cita", texto: linea.slice(2) });
      i++;
    } else if (/^- /.test(linea)) {
      const items: string[] = [];
      while (i < lineas.length && /^- /.test(lineas[i].trim())) {
        items.push(lineas[i].trim().slice(2));
        i++;
      }
      bloques.push({ tipo: "ul", items });
    } else if (/^\d+\. /.test(linea)) {
      const items: string[] = [];
      while (i < lineas.length && /^\d+\. /.test(lineas[i].trim())) {
        items.push(lineas[i].trim().replace(/^\d+\. /, ""));
        i++;
      }
      bloques.push({ tipo: "ol", items });
    } else {
      const partes: string[] = [];
      while (i < lineas.length && lineas[i].trim() && !/^(#{2,3} |> |- |\d+\. )/.test(lineas[i].trim())) {
        partes.push(lineas[i].trim());
        i++;
      }
      bloques.push({ tipo: "p", texto: partes.join(" ") });
    }
  }
  return bloques;
}

/** Divide un texto en partes normales y en **negrita**. */
export function partesNegrita(texto: string): { texto: string; negrita: boolean }[] {
  return texto
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) =>
      p.startsWith("**") && p.endsWith("**")
        ? { texto: p.slice(2, -2), negrita: true }
        : { texto: p, negrita: false }
    );
}
