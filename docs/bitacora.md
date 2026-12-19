# Bitácora de decisiones

Traza de las decisiones tomadas durante la concepción y construcción del proyecto.

> Las entradas de concepción (2026-11-28) describen el plan inicial con arquitectura AWS;
> la decisión de cierre (2026-12-19) documenta el estado productivo real, que deja ese
> plan archivado. Ver `docs/fases.md`.

## 2026-11-28 — Sesión de concepción

- **Objeto del estudio**: impactos ambientales y socioeconómicos del proyecto AWS
  en Aragón, foco en campus CAR (La Cartuja Baja, Zaragoza), expediente INAGA
  `500301/02/2024/12133` (DIA+AAI otorgada 10/07/2026, BOA nº 143).
- **Datos clave identificados** (fuente: prensa local + BOA, a validar con expedientes):
  - 3.280 GWh/año a plena carga (≈ 1/3 de la demanda eléctrica de Aragón 2025).
  - Agua: 5.311 m³/año doméstico + ≤ 205.000 m³/año industrial (toma Canal Imperial);
    balsa de 190.297 m³; consumo real 2025 de los 3 campus: 68 M litros (0,03% demanda
    industrial cuenca Ebro); solicitud +48% en El Burgo de Ebro.
  - 147,8 ha compradas a Forestalia (2024); 7 edificios de datos + 2 archivos;
    obra civil ~879 M€ (Carbonell Figueras); 210 empleos fijos en 3 turnos.
  - Programa total Aragón: 33.700 M€ hasta 2035, 11 campus, ~1.000 ha.
- **Decisiones**:
  1. Dashboard híbrido: narrativa web (Next.js en Amplify/CloudFront) + gráficos
     DIY (Recharts) + MapLibre; QuickSight solo si aporta (coste 3 USD/mes).
  2. Arquitectura serverless medallion: S3 bronze/silver/gold (Iceberg) +
     Athena + dbt-core en Lambda + Step Functions + EventBridge Scheduler.
  3. Presupuesto objetivo < 5 USD/mes; Budgets con alarma a 5 USD como primer deploy.
  4. Datos prohibidos por coste: Glue ETL, SageMaker, Redshift, RDS, ECS 24/7.
  5. Política de firma: "ingeniera ambiental y especialista en datos", estudio
     independiente sin representación de terceros; sin mención a trámites de homologación.
  6. Orquestación multi-agente aceptada para F1 (conectores en paralelo), con roles
     planner/worker/reviewer según `AGENTS.md`.
- **Pendientes**: geojson del polígono vía visor INFOSIG; parcelas catastro;
  confirmar centroide (~41.61 N, 0.76 O) con geometría oficial.

## 2026-12-19 — Cierre: etapa productiva

- **Estado**: el dashboard queda publicado y en producción en
  https://lilivalgo.github.io/datacenter-observatory-aragon/ (GitHub Pages, repo público).
- **Decisión de hosting**: no se despliega nada en AWS. Se descarta la arquitectura
  serverless medallion de la sesión de concepción (S3 bronze/silver/gold, Glue, Athena,
  dbt en Lambda, Step Functions, EventBridge, Budgets, Amplify/CloudFront). La app es una
  exportación estática de Next.js 16 servida desde la rama `gh-pages`.
- **Despliegue**: `.github/workflows/deploy.yml` construye con `NEXT_OUTPUT=export` y publica
  en `gh-pages` en cada push a `main`; `basePath: /datacenter-observatory-aragon` y
  `.nojekyll` para que carguen CSS y chunks bajo el subpath de Pages. Coste: 0 USD.
- **Fuentes**: no se añadieron capas de otras fuentes ni conectores a APIs externas; solo
  documentación administrativa pública (Resolución INAGA 10/07/2026, PIGA/Orden
  FOM/1040/2025, BOA nº 143, catálogo y validaciones), sus derivados `dataset.json`/
  `campos.json` y la imagen ilustrativa del campus. Los specs de ingesta (p. ej.
  `specs/f1-conector-esios.md`) y el plan F0–F6 quedan archivados, no ejecutados.
- **Producto final**: 3 capítulos (01 Campus · Centro de datos CAR (ZAZ102), 02 Agua,
  03 Energía), cada uno con una figura isométrica dinámica siguiendo `/anatomy`, tarjetas
  con narrativa causal y glosario de siglas, y 12 impactos por eje con fundamento y página.
- **Documentación ajustada**: `README.md`, `docs/arquitectura.md`, `docs/fases.md`,
  `docs/datos/fuentes.md` y `AGENTS.md` reflejan el estado productivo sin servicios AWS.
