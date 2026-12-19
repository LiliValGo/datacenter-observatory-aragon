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

## Guardrails de despliegue y coste (productivo)

- El proyecto está en **etapa productiva**: web estática en GitHub Pages
  (https://lilivalgo.github.io/datacenter-observatory-aragon/), sin servicios AWS.
  No crear recursos en la nube (S3, Glue, Athena, Lambda, Budgets, Amplify…).
- Publicación: push a `main` dispara `.github/workflows/deploy.yml`, que construye el
  export estático y lo publica en la rama `gh-pages`. No publicar a mano salvo necesidad.
- Mantener `basePath: /datacenter-observatory-aragon` en el build de exportación y el
  archivo `.nojekyll`; sin ellos el sitio no carga CSS ni chunks.
- No añadir capas de datos de otras fuentes ni conectores a APIs externas sin un spec
  aprobado: las fuentes son solo las registradas en `docs/datos/fuentes.md`.
- Coste objetivo: 0 USD (GitHub Pages + Actions en repo público).

## Roles sugeridos (orquestación multi-modelo)

| Rol | Responsabilidad | Perfil de modelo |
|---|---|---|
| Planner | descompone fases en specs, revisa coherencia | modelo fuerte (Kimi K3.1 Pro / GLM 5.3 / DeepSeek V4 Pro) |
| Worker | implementa un spec (componente UI, módulo de datos, documentación) | modelo medio (Qwen 3.6 / Gemma 4 / Hunyuan 4) |
| Reviewer | revisa PR: corrección, coste, seguridad, estilo | modelo fuerte, distinto del worker que escribió el código |
| Human | aprueba specs, fusiona a main, supervisa el despliegue | la autora |

## Convenciones

- Documentación en **español**; código, nombres de variables y commits en **inglés**.
- TypeScript con `biome` o `eslint`; `npx tsc --noEmit` antes de cada entrega.
- Toda fuente de datos se registra en `docs/datos/fuentes.md` antes de usarse.
- Los documentos crudos de `docs/extracted/` nunca se modifican (inmutables, append-only).
