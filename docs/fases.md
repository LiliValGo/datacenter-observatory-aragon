# Estado del proyecto: etapa productiva

El dashboard está **publicado y en producción**. No hay pipeline de datos en AWS ni fases
pendientes de ingesta/transformación: el producto final es una web estática con tres
capítulos, figureado con las convenciones de `/anatomy`, alojada en GitHub Pages.

## Estado actual

| Elemento | Estado |
|---|---|
| Dashboard (3 capítulos: Campus, Agua, Energía) | ✅ productivo |
| Figuras isométricas dinámicas (dato / agua / energía) | ✅ productivo |
| Tarjetas con narrativa causal, glosario y datos trazados | ✅ productivo |
| Impactos por eje con fundamento y página | ✅ productivo |
| Buscador que dirige a la fuente, convenciones, enlaces profundos | ✅ productivo |
| CI/CD: push a `main` → build → rama `gh-pages` → GitHub Pages | ✅ activo |
| Servicios AWS (S3, Glue, Athena, Lambda, Budgets, Amplify…) | ❌ no utilizados, descartados |
| Conectores a APIs externas / capas adicionales de fuentes | ❌ no añadidos |

**URL:** https://lilivalgo.github.io/datacenter-observatory-aragon/

## Historial de construcción

| Hito | Resultado |
|---|---|
| Concepción del estudio y diseño inicial (2026-11-28) | objeto del estudio, expediente INAGA `500301/02/2024/12133`, cifras clave; registrado en `bitacora.md` |
| Extracción y validación de fuentes | `docs/extracted/` + módulos 01–07 de validación, `dataset.json`, `campos.json` |
| Figuras iso‑glow y esquemas por capítulo | primeras versiones embebidas en el dashboard |
| Figura única y dinámica del agua | `waterProcessFigureV2.tsx` (v1 conservada como copia) |
| Vista compacta: título → figura → tarjetas → impactos | patrón aplicado a agua y energía, con glosario de siglas |
| Figura y capítulo de energía | `energyProcessFigure.tsx`, capítulo 11 → 03 |
| Figura y capítulo de campus | `campusProcessFigure.tsx`, 7 naves, capítulo 01 |
| Reordenación y limpieza | 3 capítulos, cabecera con definición de CAR, convenciones actualizadas |
| Buscador → fuente | cada resultado muestra dato + `ref` y resalta su tarjeta |
| Publicación | export estático con `basePath`, rama `gh-pages`, workflow de GitHub Actions |

## Cierre del plan anterior

El plan F0–F6 de `docs/fases.md` (versión anterior a este cambio) describía una
arquitectura serverless medallion sobre AWS (S3/Glue/Athena/dbt/Lambda), un presupuesto
de 5 USD/mes y fases de ingesta, transformación y dashboard en Amplify/CloudFront. Ese
plan **queda archivado**: el proyecto se resolvió íntegramente con documentación pública
versionada, una app Next.js estática y hosting gratuito en GitHub Pages. `AGENTS.md`
recoge los guardrails vigentes y `specs/f1-conector-esios.md` está marcado como archivado.

## Operación

- Cualquier cambio en `main` dispara `.github/workflows/deploy.yml` y republica el sitio.
- Verificación local: `cd dashboard && npx tsc --noEmit` y
  `NEXT_DIST_DIR=.next-verify npm run build`.
- Desarrollo: `npm run dev:3001` (puerto 3001 con `distDir` propio).
- Coste de operación: 0 USD.
