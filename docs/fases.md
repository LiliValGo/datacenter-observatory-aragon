# Plan por fases

| Fase | Nombre | Alcance | Estado | Criterio de cierre |
|---|---|---|---|---|
| **F0** | Cimientos | repo, AGENTS.md, bitácora, esqueleto IaC, budget alarm | 🔄 en curso | `terraform plan` sin errores + repo inicial commiteado |
| **F1** | Ingesta pública | conectores bronze: ESIOS, AEMET, SAIH-CHE, INE/Aragón Open Data, Sentinel-2 | ⬜ | 5 conectores con test + backfill mínimo en S3 |
| **F2** | Transformación | Glue Catalog + Athena + dbt (silver/gold) + indicadores PUE/WUE/carbono/agua/socio | ⬜ | tablas gold + tests dbt verdes |
| **F3** | Expedientes | parsing de documentación administrativa (INAGA/DGA/Ayto./CHE), tracker de condiciones AAI | ⬜ | expediente 500301/02/2024/12133 indexado y consultable |
| **F4** | Dashboard | Next.js + MapLibre + Recharts; módulos: energía, agua, suelo, socio, cumplimiento, simulador | ⬜ | demo pública desplegada (Amplify/CloudFront) |
| **F5** | Estudio | informe EsIA digital generado desde gold + metodología + matrices | ⬜ | informe v1 publicado (web + PDF) |
| **F6** | Productivo | CI/CD, monitoreo de coste/calidad de datos, dominio, artigo de divulgación | ⬜ | pipeline verde + README con costes reales |

## Dependencias

- F1 no requiere AWS (corre local contra APIs); F2 requiere F0+F1.
- F3 es paralela a F1–F2 (depende de la documentación administrativa obtenida).
- F4 puede empezar con datos F1 parciales (mock de gold).
- F5 cierra con F2–F3; F6 al final.

## Nota de orquestación

F1 es la fase ideal para orquestador multi-agente: 5 conectores independientes,
cada uno con spec propio, ejecutables en paralelo por workers distintos con
revisión cruzada. Ver `AGENTS.md` § Roles.
