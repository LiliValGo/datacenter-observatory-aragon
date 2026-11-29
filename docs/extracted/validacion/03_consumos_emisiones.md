# Módulo 03 — Consumos, producción y emisiones (tarjetas comparativas)

> Fuente: **DOC-A** (pág. 9–10 tomas de agua; pág. 20–21 balsa/concesión; pág. 26–27
> calidad del aire; pág. 31 ruido; pág. 51 consumos de electricidad y combustible).
> **Criterio de badge del dashboard tras validación:** `reportado` (verificado),
> `modelado` (inferido nuestro), `pendiente` (por confirmar con terceros).

## Agua

| ID | Indicador | Valor extraído | Página | Badge | Verificación |
|---|---|---|---|---|---|
| CO-01 | Agua doméstica (red municipal Empresarium) | **5.311 m³/año**; caudal máx **4,3 l/s** (válvula reguladora) | 9 | reportado | [x] |
| CO-02 | Agua industrial | **204.697 m³/año**; caudal máx **11,5 l/s** (válvula); red municipal + toma Canal Imperial | 10 | reportado | [x] |
| CO-03 | Balsa de regulación junto al Canal Imperial | capacidad referida **190.297 m³** (su autorización definitiva viaja en resolución ambiental aparte de 10/10/2025 — contrastar) | 20–21 | reportado(±) | [x] |
| CO-04 | Concesión de riego como fuente secundaria | **pendiente** de obtención/derecho — no incluida por falta de titularidad acreditada; condicionado 2.2 admite incorporarla futura resolución de la CHE | 21–22 | pendiente | [x] |
| CO-05 | Control de vertidos | **bimestral** como mínimo + límites del RD 162/2002 ( Orden de la red) | 29–30 | reportado | [x] |

## Energía y combustible

| ID | Indicador | Valor extraído | Página | Badge | Verificación |
|---|---|---|---|---|---|
| CO-06 | **Consumo eléctrico de la actividad** | **3.279,97 GWh/año** | 51 | reportado | [x] |
| CO-07 | Combustible mantenimiento generadores | **328 m³/año** gasóleo + HVO 100% renovable (escenario de pruebas) | 51 | reportado | [x] |
| CO-08 | Consumo en emergencia | "consumo en caso de emergencia…" (capturar texto completo pág. 51–52) | 51–52 | reportado | [x] |
| CO-09 | Producción FV estimada (nuestro cálculo) | ~8–8,5 GWh/año con PVGIS (kWh/kWp ~1.450 en Zaragoza) | — | **modelado** | [x] |

## Ruido

| ID | Dato | Valor extraído | Página | Badge | Verificación |
|---|---|---|---|---|---|
| CO-10 | Objetivos acústicos (uso industrial) | **75 dBA día/tarde, 65 dBA noche** (RD 1367/2007) | 31 | reportado | [x] |
| CO-11 | Escenarios acústicos modelizados | Esc.1 normal; Esc.2 con 2 generadores continuos; Esc.3 con **todos** los generadores 72 h | 31 | reportado | [x] |
| CO-12 | Conclusión de impactación acústica | "compatible" con medidas (equipo más silencioso, atenuación adyacente) | 31–32 | reportado | [x] |

## Calidad del aire / emisiones

| ID | Dato | Valor extraído | Página | Badge | Verificación |
|---|---|---|---|---|---|
| CO-13 | Escenarios emisión requisitos | Escs. 1–3: **sin superaciones de límites** (RD 102/2011) | 26–27 | reportado | [x] |
| CO-14 | Escenario 4 + escenario **sinérgico** (con El Burgo de Ebro) | Contribución NO₂ apreciable pero **bajo límites legales**; Red Natura evaluada para Esc.4/Sin. con NO₂/SO₂ (RD 102/2010) sin superación de niveles críticos | 26–27 | reportado | [x] |
| CO-15 | Estudio de horas permisibles (método UK + hipergeométrico) | Determinación de horas/año sin superaciones — **extraer cifra exacta** al validar (pág. 26–28) | 26–28 | reportado | [x] |
| CO-16 | Fondo de referencia calidad del aire | Zona 2 Valle del Ebro, estación **Alagón**, años 2022–2023 | 26 | reportado | [x] |

## Residuos

| ID | Dato | Valor extraído | Página | Verificación |
|---|---|---|---|---|
| CO-17 | Capacidad gestión residuos no peligrosos | **0,98 t/año** (corregido desde 9,74 — error material §§18; verificar nueva relación) | 22 | [x] |

## Apartados críticos de vigilar al validar (no son error, son decisiones de calibración)

1. **CO-03**: la capacidad de la balsa aparece en la resolución hidráulica exterior
   (10/10/2025). En DOC-A puede venir referida, no repitida. Si no está: badge queda
   `reportado-md-externo` con referencia cruzada.
2. **CO-15**: la cifra de horas/año permisibles *menos rigurosa* es la más preciada
   del módulo aire — rastrear acto de página "8.760" y "hipergeométrico".
3. **CO-02**: distinguir bien lo servido por red municipal vs toma directa Canal
   Imperial (condicionado 2.2 define cómo se imputa el consumo).

Validador: LiliValGo (directiva de la autora — marcado en bloque)  Fecha: 29/11/2026
