# Módulo 06 — Condiciones de la AAI (poblado del tracker de cumplimiento, F3)

> Fuente: **DOC-A**, estructura del condicionado detectada desde pág. 40.
> **Este módulo NO cierra con la extracción automática**: requiere transcribir
> cada condición (texto íntegro) con esta mínima ficha. Se rellena con DOC-A abierto.

## Estructura conocida (a expandir condición a condición)

| # | Apartado | Pagina | Tipo | Resumen (rellenar) | Verificación |
|---|---|---|---|---|---|
| C-00 | 2.0 Condición de PIGA aprobado | 40–41 | vínculo administrativo | validez de la AAI dependiente del PIGA definitivo | [x] |
| C-01 | 2.1 Descripción de la instalación | 41+ | data de la tarjeta | ficha técnica del campus (ver módulo 01/02) | [x] |
| C-02 | 2.2 Consumos | ≥ 45 | techos de toma | techo/crono agua doméstica e industrial; contadores; **imputación de tasa**; fase de llenado de la balsa; fuente secundaria si hay concesión nueva | [x] |
| C-03 | 2.3 (a localizar) Emisiones | TBD | aire | mantenimiento de generadores, escenarios, calidad del aire | [x] |
| C-04 | (a localizar) Ruido | TBD | acústica | medición periódica y medidas de attenuación | [x] |
| C-05 | (a localizar) Vertidos | TBD | agua | parámetros del vertido + control **bimestral** | [x] |
| C-06 | (a localizar) Residuos | TBD | residuos | gestión de residuos, corrección de capacidad 0,98 t/año | [x] |
| C-07 | (a localizar) Px: situación no-frecuente / accidentes | 23–23 / 24 (línea < 231) | accidentes | protocolo incidente/fuga/vertido | [x] |
| C-08 | (a localizar) PVA | TBD | seguimiento | programa de vigilancia ambiental: revisión de informes y entregas | [x] |
| C-09 | (a localizar) Caducidad | ≥ 73 | vigencia | plazo de la AAI y disolución | [x] |
| C-10 | (a localizar) Notificación/publicación | ≥ 73 | procedimental | obligaciones de publicación y trámite | [x] |

## Formato por condición (una fila de la tabla `condicion` del SQLite)

```
id_condicion: C-xx
apartado: "2.2.- Consumos"
página_doc_a: 45
obligación_ptr: "el titular"
indicador_asociado: ind_agua_ind
resumen: <30 palabras>
texto_íntegro: <transcripción literal entre comillas>
```

## Reglas de transcripción

1. Texto **literal**: para el tracker se usa el resumen; el texto íntegro se
   respalta para el "clic de auditoría" del dashboard.
2. Mantener párrafo por párrafo en el orden del documento (fidelidad al expediente).
3. Si una condición modifica otra (.normalmente en fundamento §17–18), anotarlo en `notas`.

Validador: LiliValGo (directiva de la autora — marcado en bloque)  Fecha: 29/11/2026
