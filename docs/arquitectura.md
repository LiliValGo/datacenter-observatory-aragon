# Arquitectura objetivo

```
            ┌────────────────────────── AWS (serverless) ──────────────────────────┐
EventBridge ─▶ Lambda ingest ──▶ S3 bronze (raw, inmutable)                        │
 Scheduler  │   (ESIOS/AEMET/SAIH/INE/Sentinel)                                     │
            │        │                                                               │
            │        ▼                                                               │
            │   Glue Catalog + Athena ──▶ S3 silver (Parquet/Iceberg, limpio)       │
            │        │                    │                                          │
            │        ▼                    ▼                                          │
            │   dbt-core (en Lambda) ──▶ S3 gold (indicadores EsIA)                 │
            │        │                                                               │
            │        ▼                                                               │
            │   Step Functions (orquestación) + Data Quality tests                  │
            │        │                                                               │
            │        ▼                                                               │
            │   API Gateway + Lambda ◀── Dashboard: Next.js (Amplify/CloudFront)    │
            │                              MapLibre + Recharts (QuickSight opcional)│
            │                                                                        │
            │   AWS Budgets (alarma 5 USD) · CloudWatch alarms · IAM mínimo         │
            └───────────────────────────────────────────────────────────────────────┘
```

## Zonas de datos

| Zona | Contenido | Formato | Mutabilidad |
|---|---|---|---|
| bronze | raw tal como llega de la API/fuente | JSON/CSV original | append-only |
| silver | limpio, tipado, particionado por fecha | Parquet/Iceberg | merge por clave |
| gold | indicadores del estudio (energía, agua, suelo, socio, cumplimiento) | Parquet/Iceberg | rebuild por versión |

## Modelado de indicadores (gold) — borrador

- `ind_energia_diaria`: demanda REE Aragón, % renovable, gCO₂/kWh, consumo atribuible proyecto (escenario).
- `ind_agua_diaria`: consumos autorizados vs. reales (si hay datos), caudal Ebro/Canal Imperial, nivel embalses, SPI.
- `ind_suelo_ndvi`: serie NDVI por parcela (Sentinel-2), cambio CORINE.
- `ind_socio_mensual`: paro comarcal, afiliaciones, PIB anual, empleos comprometidos vs. detectados.
- `dim_campus`: los 11 campus, estado de tramitación, superficies, consumos autorizados.
- `fact_condiciones_aai`: condiciones de la AAI CAR con estado de seguimiento.

## Decisiones de implementación

- dbt corre en Lambda con `dbt-athena` (evita Glue ETL: coste).
- Iceberg para silver/gold (evolución de esquema + time travel).
- La web es estática/SSG cuando sea posible (CloudFront 1 TB gratis).
- Credenciales AWS: solo en CI con roles IAM mínimos; los agentes locales nunca
  tienen credenciales.
