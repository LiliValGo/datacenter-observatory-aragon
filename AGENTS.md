# Reglas para agentes IA que trabajen en este repo

Este repo está pensado para ser trabajado por agentes (orquestador + workers).
Cualquier agente (humano o IA) DEBE seguir estas reglas.

## Contrato de trabajo

1. **Una tarea = un spec** en `specs/<fase>-<nombre>.md` con: objetivo, entradas,
   salidas, criterios de aceptación y prohibiciones. No se trabaja sin spec.
2. **Ramas por tarea**: `feat/<fase>-<slug>`. Commits pequeños y descriptivos
   (conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, `infra:`).
3. **Entregables verificables**: cada tarea termina con código que corre + test o
   validación documentada en el spec ("cómo lo comprobé").
4. **Prohibido**: secretos/credenciales en código, `git push --force`, commits a
   `main` sin revisión, instalar dependencias no justificadas en el spec.

## Guardrails de coste (crítico)

- Nada de Glue ETL jobs, SageMaker, Redshift, RDS, ECS 24/7, OpenSearch.
- Athena: siempre Parquet + particiones; ninguna query que escanee > 100 MB sin
  justificación en el spec.
- Toda creación de recursos AWS pasa por `infra/` (Terraform) — nunca por consola.
- AWS Budgets con alarma a 5 USD es el primer módulo que se despliega (F0).

## Roles sugeridos (orquestación multi-modelo)

| Rol | Responsabilidad | Perfil de modelo |
|---|---|---|
| Planner | descompone fases en specs, revisa coherencia | modelo fuerte (Kimi K3.1 Pro / GLM 5.3 / DeepSeek V4 Pro) |
| Worker | implementa un spec (conector, módulo Terraform, componente UI) | modelo medio (Qwen 3.6 / Gemma 4 / Hunyuan 4) |
| Reviewer | revisa PR: corrección, coste, seguridad, estilo | modelo fuerte, distinto del worker que escribió el código |
| Human | aprueba specs, fusiona a main, opera AWS | la autora |

## Convenciones

- Documentación en **español**; código, nombres de variables y commits en **inglés**.
- Python ≥ 3.11 con `ruff`; TypeScript con `biome` o `eslint`; Terraform con `fmt` + `validate`.
- Toda fuente de datos se registra en `docs/datos/fuentes.md` antes de usarse.
- Los datos crudos nunca se modifican: bronze es inmutable (append-only).
