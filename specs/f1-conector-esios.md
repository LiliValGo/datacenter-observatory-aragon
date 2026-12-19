> **ARCHIVADO (2026-12-19)** — Spec del plan F1 de ingesta sobre AWS, nunca ejecutado.
> El proyecto se publicó en GitHub Pages sin servicios AWS ni capas de fuentes externas.
> Ver `docs/fases.md` y `docs/datos/fuentes.md`.

# Spec — F1: Conector ESIOS (Red Eléctrica)

- **Fase:** F1
- **Prioridad:** alta (primera pieza del módulo energía)
- **Worker sugerido:** cualquier modelo medio; reviewer con modelo fuerte

## Objetivo

Ingesta diaria de demanda eléctrica, mix de generación e intensidad de CO₂ del
sistema español (con desagregación disponible por CCAA/territorio) hacia S3 bronze.

## Entradas

- API ESIOS (token gratuito: registrarse en esios.ree.es).
- Variables: demanda real/horaria, generación por tecnología, CO₂ asociado.

## Salidas

- `s3://<bucket-bronze>/esios/fecha=YYYY-MM-DD/*.json` (raw, append-only).
- Registro en `docs/datos/fuentes.md` actualizado (estado ✅).

## Criterios de aceptación

1. `ingest/esios/connector.py` con cliente tipado, reintentos exponenciales y
   rate-limit respetuoso.
2. Modo `--dry-run` que corre 100% local (escribe en `./tmp/`) sin credenciales AWS.
3. Test unitario del parser con payload de ejemplo commiteado (fixture).
4. Backfill de los últimos 7 días ejecutado en local y reportado en el PR.
5. Coste AWS estimado documentado en el PR (< 0,01 USD/mes).

## Prohibiciones

- No almacenar el token en el repo (usar env var `ESIOS_TOKEN` / AWS Secrets en F6).
- No normalizar datos en bronze (eso es silver, F2).
