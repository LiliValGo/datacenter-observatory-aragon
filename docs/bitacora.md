# Bitácora de decisiones

Traza de las decisiones tomadas durante la concepción del proyecto.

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
  6. Política de firma: "ingeniera ambiental y especialista en datos", estudio
     independiente sin representación de terceros; sin mención a trámites de homologación.
  7. Orquestación multi-agente aceptada para F1 (conectores en paralelo), con roles
     planner/worker/reviewer según `AGENTS.md`.
- **Pendientes**: geojson del polígono vía visor INFOSIG; parcelas catastro;
  confirmar centroide (~41.61 N, 0.76 O) con geometría oficial.
