# ARVI · Calculadoras laborales Perú

Web de calculadoras laborales gratuitas (gratificación, CTS, liquidación, sueldo neto y renta de 5ta).
**Etapa 2:** motor de cálculo con fórmulas reales, tabla de parámetros (`/parametros`) y pruebas automáticas (`npm test`).
**Etapa 3:** contenido y SEO para aparecer en Google (guías completas, datos estructurados, sitemap e imágenes para compartir).

> "ARVI" es un nombre temporal. Para cambiarlo, edita `SITIO.nombre` en `src/lib/seo.ts` y el texto del logo en `src/components/shared/Logo.tsx`.

## Cómo abrir la web en tu computadora

Necesitas tener instalado **Node.js 22 o superior** (https://nodejs.org, versión LTS).

1. Abre esta carpeta en Visual Studio Code (Archivo → Abrir carpeta).
2. Abre la terminal de VS Code: menú **Terminal → Nueva terminal**.
   - Si la terminal dice que "la ejecución de scripts está deshabilitada", usa `npm.cmd` en lugar de `npm` (por ejemplo `npm.cmd install`).
3. Instala las dependencias (solo la primera vez, tarda 1–2 minutos):
   ```bash
   npm install
   ```
4. Levanta la web:
   ```bash
   npm run dev
   ```
5. Abre en tu navegador: **http://localhost:3000**

Para detener la web, en la terminal presiona `Ctrl + C`.

### Verla en tu celular
1. El celular y la computadora deben estar en la **misma red wifi**.
2. Con `npm run dev` corriendo, mira la línea **Network** de la terminal, por ejemplo `http://192.168.1.25:3000`.
3. Escribe esa dirección en el navegador del celular.
4. Si no carga, permite a Node.js en el Firewall de Windows (redes privadas).

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Web en modo desarrollo (se actualiza al guardar) |
| `npm run build` | Revisa que todo compile sin errores |
| `npm start` | Sirve la versión compilada |
| `npm run lint` | Revisa el estilo del código |
| `npm test` | Corre las pruebas de las fórmulas (Vitest) |

## Dónde está cada cosa

- `src/app/` páginas (una carpeta por ruta).
- `src/components/` componentes visuales (`ui/` son de shadcn/ui).
- `src/lib/parametros/parametros.ts` **único lugar** con valores legales (RMV, UIT, tasas).
- `src/lib/calculos/` fórmulas reales (sin React).
- `tests/` pruebas automáticas de las fórmulas con casos calculados a mano.
- `src/lib/schemas/` validaciones de los formularios (Zod).
- `src/lib/contenido/` catálogo de calculadoras, preguntas frecuentes, guías y fechas.
- `src/types/index.ts` modelos de datos.

- `src/lib/seo.ts` nombre, dirección del sitio y metadatos de cada página.
- `src/lib/schema.ts` datos estructurados (schema.org) que lee Google.
- `src/lib/og.tsx` diseño de las imágenes que salen al compartir un enlace (WhatsApp, Facebook, X).

## SEO: cómo aparecer en Google

Lo que ya hace la web sola:
- `/sitemap.xml` lista todas las páginas y `/robots.txt` le dice a Google dónde está.
- Cada página tiene título, descripción, dirección canónica e imagen para compartir.
- Datos estructurados: calculadoras (WebApplication), preguntas frecuentes (FAQPage), guías (Article), migas de pan (BreadcrumbList) y la marca (Organization).
- Las versiones de prueba de Vercel (preview) se ocultan de Google; solo se indexa producción.

Lo que tienes que hacer tú (una sola vez):
1. **Dominio propio.** Cómpralo (por ejemplo, en Punto.pe para `.pe` o en Namecheap/Cloudflare para `.com`). En Vercel: proyecto → *Settings → Domains → Add* y sigue las instrucciones de DNS. El sitemap y los enlaces se actualizan solos con el nuevo dominio.
2. **Google Search Console.** Entra a <https://search.google.com/search-console>, agrega tu dominio y elige la verificación por *etiqueta HTML*. Copia solo el código (lo que va en `content="..."`) y en Vercel créalo en *Settings → Environment Variables* con el nombre `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Vuelve a desplegar y pulsa *Verificar*.
3. En Search Console, en *Sitemaps*, envía `sitemap.xml`.
4. Opcional: si usas un dominio distinto al de Vercel, puedes fijarlo con la variable `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://arvi.pe`).

Para que una guía nueva posicione mejor: agrégala en `src/lib/contenido/guias.ts` con un título que tenga la frase que la gente busca, enlaza la calculadora relacionada y actualiza `fechaActualizacion` cuando la cambies.

## Pendientes marcados con `TODO: confirmar`
- Fecha de la declaración anual de renta (cronograma SUNAT).
- Indemnización de contratos a plazo fijo en mypes.
- Número de WhatsApp y correo de contacto (`src/lib/seo.ts`).
