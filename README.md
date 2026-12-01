# ARVI · Calculadoras laborales Perú

Web de calculadoras laborales gratuitas (gratificación, CTS, liquidación, sueldo neto y renta de 5ta).
**Etapa 2:** motor de cálculo con fórmulas reales, tabla de parámetros (`/parametros`) y pruebas automáticas (`npm test`).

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

## Pendientes marcados con `TODO: confirmar`
- Fecha de la declaración anual de renta (cronograma SUNAT).
- Indemnización de contratos a plazo fijo en mypes.
- Número de WhatsApp y correo de contacto (`src/lib/seo.ts`).
