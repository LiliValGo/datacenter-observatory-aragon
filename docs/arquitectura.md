# Arquitectura (productiva)

El dashboard es una **exportación estática** de Next.js 16 (App Router, React 19,
TypeScript) publicada en GitHub Pages. No hay servidor de aplicación, ni API, ni
servicios AWS: todo el contenido se genera en el build y se sirve como HTML/CSS/JS.

```
┌─────────────────────────── Repo (rama main) ───────────────────────────────┐
│  dashboard/app/data/    capítulos, tipos, content.ts, dataset.json          │
│       │                 (CHAPTERS / FLAT / STATS, 3 capítulos)             │
│       ▼                                                                     │
│  dashboard/app/page.tsx  Dashboard, WaterCompactView, EnergyCompactView,    │
│       │                 CampusCompactView, ConventionsView, búsqueda        │
│       ▼                                                                     │
│  *ProcessFigure.tsx      figuras isométricas SVG dinámicas + kit propio     │
│       │                 (P, IsoBox, IsoCyl, GableRoof, IsoFlow, ...)       │
│       ▼                                                                     │
│  next build (output: "export", basePath: /datacenter-observatory-aragon)   │
└───────────────────────────────┬───────────────────────────────────────────┘
                                │  .next-export/ (HTML + _next/static + .nojekyll)
                                ▼
        GitHub Actions ─▶ rama gh-pages ─▶ GitHub Pages (CDN público)
                                             https://lilivalgo.github.io/datacenter-observatory-aragon/
```

## Despliegue

| Pieza | Valor |
|---|---|
| Workflow | `.github/workflows/deploy.yml` (push a `main` y `workflow_dispatch`) |
| Build | `NEXT_OUTPUT=export NEXT_DIST_DIR=.next-export npm run build` |
| Publicación | `peaceiris/actions-gh-pages@v4` → rama `gh-pages`, `enable_jekyll: false` |
| Sitio | GitHub Pages desde la rama `gh-pages` (activado automáticamente) |
| `basePath` | `/datacenter-observatory-aragon` (imprescindible: el sitio no está en la raíz) |
| `.nojekyll` | evita que Jekyll ignore los directorios `_next/` |
| Coste | 0 USD (GitHub Pages + Actions en repo público) |

`next.config.ts` aplica `output`, `basePath` y desactiva `cacheComponents`/
`partialPrefetching` solo con `NEXT_OUTPUT=export`, porque PPR no es compatible con la
exportación estática; el desarrollo local (`npm run dev:3001`) conserva la configuración
original. `distDir` se controla con `NEXT_DIST_DIR` para no pisar el servidor de desarrollo.

## Estructura de la aplicación

| Elemento | Responsabilidad |
|---|---|
| `content.ts` | `CHAPTERS` (3), `FLAT` (subcapítulos internos), `STATS` |
| `page.tsx` | estado de navegación, sidebar, ramas por capítulo, búsqueda con foco en la fuente |
| Vistas compactas | título → figura → tarjetas causales → impactos por eje con fundamento |
| Figuras | un único SVG isométrico por capítulo; hover → lectura viva, clic → tarjeta |
| `conventions.tsx` | glifos por forma (`ShapeGlyph`) y badges de procedencia |
| `globals.css` | sistema de diseño (`.wm-*`, `.em-*`, `.cp-*`, `.water-*`, `.axis-*`) |

Cada capítulo tiene su **elemento dinámico**: el dato (Campus), el agua (Agua) y la
energía (Energía), animado con flujos `stroke-dashoffset` y paquetes `animateMotion`.
Las figuras siguen las reglas de `/anatomy` (objeto como explicación, cuatro tonos, un
acento, sin texto en el dibujo, números desde el modelo) y no reutilizan glifos de otros
dominios (p. ej. llaves de paso del agua en energía o campus).

## Datos

No hay capas de ingesta ni transformación: los datos viven en módulos TypeScript
versionados (`chapters-campus.ts`, `chapters-agua.ts`, `chapters-energia.ts` y
`chapters-territorio.ts` como fuente de trazabilidad, fuera de navegación), derivados de
los documentos administrativos de `docs/extracted/`. Cada fila lleva `src` (`aai`/`est`/
`pend`) y `ref` de página. Ver `docs/datos/fuentes.md`.

## Verificación

- `npx tsc --noEmit` y `NEXT_DIST_DIR=.next-verify npm run build`.
- Comprobaciones con navegador headless: figura montada, ≥40 piezas, flujos animados,
  hover/clic, 0 errores JS, sin texto en el SVG, sin desbordes, orden de secciones.
- Tras el push: workflow en verde y `https://lilivalgo.github.io/datacenter-observatory-aragon/`
  respondiendo 200 con CSS y chunks bajo el `basePath` correcto.
