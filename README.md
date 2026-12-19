# Observatorio de Impactos — Centro de datos CAR (ZAZ102)

Dashboard público de análisis del estudio de impactos ambientales, socioeconómicos,
urbanísticos y culturales del centro de almacenamiento de datos CAR (Amazon Data Services
Spain, S.L.) en La Cartuja Baja, Zaragoza.

- **Estado:** etapa productiva
- **URL pública:** https://lilivalgo.github.io/datacenter-observatory-aragon/
- **Repositorio:** `LiliValGo/datacenter-observatory-aragon` (público, rama `main`)
- **Reglas para agentes IA:** [`AGENTS.md`](AGENTS.md)

## Contenido

Tres capítulos, cada uno con **una figura isométrica dinámica**, tarjetas de datos con
narrativa causal (siglas definidas) y 12 impactos por eje con su fundamento y página:

| Capítulo | Figura | Elemento dinámico |
|---|---|---|
| 01 Campus · Centro de datos CAR (ZAZ102) | 7 naves, cubiertas, generadores, reservorios, sección interior | el dato |
| 02 Planta de tratamiento de agua | ciclo completo del agua | el agua |
| 03 Sistema eléctrico del campus | acometida, naves, respaldo, renovables | la energía |

Las figuras siguen las convenciones de la skill `/anatomy`
(https://skills.wheresryan.sh/anatomy): cámara isométrica única, sólidos en cuatro tonos,
un acento iluminado, sin texto dentro del dibujo, números verdaderos desde el modelo y
lectura viva en las esquinas. El paquete `anatomy-figures` se usa como referencia visual.

Interacciones: hover sobre piezas (lectura viva), clic → tarjeta del sistema, buscador que
dirige a la fuente del dato, teclado, enlaces profundos `?sub=` y vista de convenciones.

## Arquitectura y despliegue

**Sin servicios AWS.** Es una exportación estática de Next.js 16 servida por GitHub Pages:

```
main (push) ─▶ GitHub Actions (.github/workflows/deploy.yml)
                 ├─ npm ci
                 ├─ NEXT_OUTPUT=export NEXT_DIST_DIR=.next-export npm run build
                 └─ peaceiris/actions-gh-pages ─▶ rama gh-pages (solo estáticos + .nojekyll)
                                                     │
                                                     ▼
                                     GitHub Pages ─▶ https://lilivalgo.github.io/datacenter-observatory-aragon/
```

`next.config.ts` activa `output: "export"` y `basePath: /datacenter-observatory-aragon`
solo cuando `NEXT_OUTPUT=export`; en desarrollo no cambia nada. Coste de hosting: 0 USD.

## Quickstart

```bash
# Desarrollo local (puerto 3001, distDir separado)
npm run dev:3001

# Verificación
cd dashboard && npx tsc --noEmit
NEXT_DIST_DIR=.next-verify npm run build

# Exportación estática (equivalente a la del workflow)
cd dashboard && NEXT_OUTPUT=export NEXT_DIST_DIR=.next-export npm run build
```

## Estructura

```
├── AGENTS.md                    # reglas y guardrails para agentes IA
├── .github/workflows/deploy.yml # build + publicación en gh-pages
├── docs/
│   ├── arquitectura.md          # arquitectura real del dashboard
│   ├── fases.md                 # estado productivo e historial
│   ├── bitacora.md              # log de decisiones
│   ├── datos/fuentes.md         # registro de fuentes usadas
│   └── extracted/               # documentos administrativos (inmutables)
│       └── validacion/          # módulos de validación de cifras
├── specs/                       # plantilla y specs históricos (archivados)
├── dashboard/
│   ├── app/
│   │   ├── page.tsx             # dashboard, vistas compactas, convenciones, búsqueda
│   │   ├── globals.css          # sistema de diseño
│   │   ├── *ProcessFigure*.tsx  # figuras isométricas dinámicas (campus/agua/energía)
│   │   ├── figures.tsx          # registro de figuras /anatomy
│   │   ├── conventions.tsx      # glifos por forma y badges de fuente
│   │   └── data/                # capítulos, tipos, content.ts, dataset.json, campos.json
│   ├── package.json             # dev / dev:3001 / build
│   └── next.config.ts           # export + basePath + distDir por entorno
└── package.json                 # delegación de scripts a dashboard/
```

## Fuentes de datos

Solo documentación administrativa pública y sus derivados de validación: Resolución INAGA
10/07/2026 (DIA+AAI), Orden FOM/1040/2025 del PIGA, BOA nº 143 de 27/07/2026, catálogo de
visualización y módulos 01–07 de validación. **No se añadieron capas de otras fuentes** ni
conectores a APIs externas. Detalle en [`docs/datos/fuentes.md`](docs/datos/fuentes.md).

## Principios

1. **Solo datos públicos y citados** — cada cifra lleva fuente, página y etiqueta
   `AAI oficial` / `est. / derivado` / `pendiente`.
2. **Coste cero** — hosting estático en GitHub Pages, sin infraestructura en la nube.
3. **Neutral y riguroso** — sin advocacy; discrepancias y condicionado se muestran.
4. **Trazable** — los documentos crudos de `docs/extracted/` no se modifican.
5. **Sin marcas de terceros** en el producto final.
