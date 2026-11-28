# AWS Zaragoza — Observatorio de Impactos

Dashboard + estudio independiente de impactos ambientales y socioeconómicos de los
centros de datos de AWS (Amazon Data Services Spain, SL) en Aragón, con foco en el
campus CAR (La Cartuja Baja, Zaragoza).

- **Autora:** Ing. Ambiental + Data Engineer (estudio independiente, datos 100% públicos)
- **Estado:** Fase 0 — cimientos del repo
- **Reglas para agentes IA:** ver [`AGENTS.md`](AGENTS.md)

## Estructura

```
├── AGENTS.md          # reglas y guardrails para agentes IA
├── docs/
│   ├── fases.md       # plan por fases y estado
│   ├── arquitectura.md
│   ├── bitacora.md    # log de decisiones (traza del proyecto)
│   └── datos/fuentes.md
├── specs/             # tickets/specs por tarea (entrada de agentes)
├── infra/             # Terraform (S3, Glue Catalog, Athena, Lambda, IAM, budgets)
├── ingest/            # conectores: ESIOS, AEMET, SAIH-CHE, INE/AOD, Sentinel
├── transform/         # dbt-core sobre Athena (silver/gold, indicadores)
├── dashboard/         # Next.js + MapLibre + Recharts (QuickSight opcional)
├── study/             # informe EsIA digital (metodología, matrices, resultados)
```

## Principios

1. **Solo datos públicos y citados** — cada indicador tiene fuente y fecha de consulta.
2. **Serverless y casi coste cero** — presupuesto objetivo < 5 USD/mes; alarmas desde el día 1.
3. **Reproducible** — IaC + datos versionados por zona S3 (bronze/silver/gold, Iceberg).
4. **Neutral y riguroso** — sin advocacy; metodología EsIA estándar (línea base → indicadores → significancia → seguimiento).
5. **Sin marcas de terceros** en branding del producto final.

## Quickstart (por completar en F0–F1)

```bash
# infra
cd infra && terraform init && terraform plan
# ingesta local (dry-run, sin AWS)
python ingest/run_local.py
```
