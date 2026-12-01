// Conversor mínimo de Markdown a bloques (sin librerías externas).
// Soporta: ## títulos, ### subtítulos, listas (- y 1.), citas (>), tablas (| a | b |), **negrita** y párrafos.

const celdas = (linea: string) =>
  linea.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

export type BloqueMd =
  | { tipo: "h2"; texto: string; id: string }
  | { tipo: "h3"; texto: string; id: string }
  | { tipo: "p"; texto: string }
  | { tipo: "cita"; texto: string }
  | { tipo: "ul"; items: string[] }
  | { tipo: "ol"; items: string[] }
  | { tipo: "tabla"; encabezado: string[]; filas: string[][] };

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
    } else if (linea.startsWith("|")) {
      const filas: string[][] = [];
      while (i < lineas.length && lineas[i].trim().startsWith("|")) {
        const fila = celdas(lineas[i]);
        if (!fila.every((c) => /^:?-{3,}:?$/.test(c))) filas.push(fila);
        i++;
      }
      const [encabezado = [], ...resto] = filas;
      bloques.push({ tipo: "tabla", encabezado, filas: resto });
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
      while (i < lineas.length && lineas[i].trim() && !/^(#{2,3} |> |- |\d+\. |\|)/.test(lineas[i].trim())) {
        partes.push(lineas[i].trim());
        i++;
      }
      bloques.push({ tipo: "p", texto: partes.join(" ") });
    }
  }
  return bloques;
}

export type ParteTexto =
  | { tipo: "texto"; texto: string }
  | { tipo: "negrita"; texto: string }
  | { tipo: "enlace"; texto: string; href: string };

/** Divide un texto en partes normales, **negrita** y [enlaces](/ruta). */
export function partesTexto(texto: string): ParteTexto[] {
  return texto
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((p): ParteTexto => {
      if (p.startsWith("**") && p.endsWith("**")) return { tipo: "negrita", texto: p.slice(2, -2) };
      const enlace = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
      if (enlace) return { tipo: "enlace", texto: enlace[1], href: enlace[2] };
      return { tipo: "texto", texto: p };
    });
}
