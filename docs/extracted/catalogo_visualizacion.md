# Catálogo de datos extraídos de los documentos oficiales

> Fuente A: **Resolución Inaga 10/07/2026** (DIA + AAI campus CAR) — `resolucion_inaga_aai_car_2026-07-10.md` (84 págs)
> Fuente B: **Orden FOM/1040/2025** (aprobación definitiva parcial PIGA) — `orden_piga_ampliacion_aws_2025-08-22.md` (200 págs)
> Fuente C: **Anuncio BOA nº 143 (27/07/2026)** — `anuncio_boa_143_2026-07-27.md` (1 pág)
> Pendiente de revisión humana página a página. Refs. = página del PDF.
> Los ID `ind_*`, `cond_*`, `inf_*` son las claves del staging SQLite (docs/arquitectura.md).

## 1. Identidad del proyecto (tarjeta "ficha técnica")

| Dato | Valor | Ref. | Contraste público posible |
|---|---|---|---|
| Denominación | Centro de datos CAR (ZAZ102) | p.41 | — |
| Promotor | Amazon Data Services Spain, S.L. (NIF B-878119556) | p.40 | Registro mercantil |
| CNAE | 63.11 (procesamiento de datos, hosting) | p.40 | — |
| Parcela | Polígono 72, Parcela 4, Acampo Arpal, La Cartuja Baja | p.41 | Catastro (parcela rústica) |
| Coordenadas UTM ETRS89 30N | X=683.142, Y=4.604.428 | p.40 | **Georreferencia exacta → mapa/3D** (~41.6120 N, 0.7459 W aprox. a verificar) |
| Superficie ámbito conjunto | 1.285.490,95 m² | p.41 | Catastro/PIGA |
| Parcela ocupada por CAR | 167.035 m² (construcciones 151.835 + pavimento 15.200) | p.41 | Catastro |
| Distancia al núcleo | 5,9 km SE de Zaragoza | p.41 | OSM |
| Expediente | INAGA 500301/02/2024/12133 | todo | INAREIA |

## 2. Infraestructuras (para volúmenes 3D sobre el terreno)

| Dato | Valor | Ref. | Visualización |
|---|---|---|---|
| Edificios de datos | 7 de una planta (A–G; 6 grandes + 1 pequeño B) | p.42, p.71 | extrusión 3D |
| Edificios de archivo | 2 | p.42 | extrusión 3D |
| Edificio de control | 1 | p.42 | extrusión 3D |
| Planta de pretratamiento/tratamiento de agua | 1 | p.42 | extrusión 3D |
| Garita de seguridad | 1 | p.42 | detalle 3D |
| Subestaciones eléctricas | 2 | p.42 | extrusión 3D |
| Reservorios de agua | 2 (depósitos, enlace 4,6 km desde red) | p.42, p.45 | cilindros 3D |
| **Planta fotovoltaica flotante** | **5.750 kW = 11.656 módulos × 590 Wp** sobre reservorios | p.42 | escena 3D + tarjeta solar |
| Generadores diésel de reserva | 118 motores: tipo 1 (2,8 MWe/7,86 MWt) ×26 por edificio grande, tipo 2 (1 MWe/3,69 MWt), tipo 3 (880 kWe/2,52 MWt) | p.72–73 | contador 3D por edificio |
| Potencia térmica total instalada | **1.373,82 MWt** (mallado razón IPPC grupo 1.1.a) | p.3, p.40 | tarjeta |
| Potencia eléctrica total generadores | ~498,76 MWe | p.72 | tarjeta |
| Belly tanks | 18 m³ por generador principal (5 m³ secundarios); depósitos 3 × 677 m³ por edificio grande | p.43, p.72 | detalle 3D |
| Torres/chimeneas | 15 m × 0,6 m (edificios), 6,3 m (PTA) | p.72 | 3D |
| Aparcamientos | 252 plazas (edificios principales) | p.11 | 3D/card |

## 3. Consumos y emisiones (tarjetas comparativas centrales)

| ID | Indicador | Valor | Ref. | Contraste público |
|---|---|---|---|---|
| `ind_elec` | **Consumo eléctrico anual** | **3.279,97 GWh/año** | p.51 | REE ESIOS (demanda Aragón 2025 ≈ 10.659 GWh → ~30,8%) |
| `ind_agua_dom` | Agua doméstica (red municipal Empresarium) | **5.311 m³/año**, caudal máx 4,3 l/s | p.9–10 | SAIH/Ayto. |
| `ind_agua_ind` | Agua industrial (red municipal + Canal Imperial) | **204.697 m³/año**, caudal máx 11,5 l/s | p.10 | CHE (Canal Imperial) |
| `ind_balsa` | Balsa de regulación junto al Canal Imperial | capacidad 190.297 m³ (pendiente de ratificar en Anexo por CHE) | p.20–21 | CHE |
| `ind_combust` | Gasóleo/HVO mantenimiento | 328 m³/año | p.51 | PRTR? |
| `ind_pv` | Producción FV autoconsumo | 5.750 kWp (11.656 mód.) | p.42 | PVGIS (~8,3 GWh/año modelado) |
| `ind_ruido` | Objetivos calidad acústica (suelo industrial) | 75 dBA día/tarde, 65 dBA noche; 3 escenarios modelizados; impacto "compatible" | p.31 | RD 1367/2007 |
| `ind_emisiones` | Calidad del aire (generadores) | Esc.1–3 sin superaciones; Esc.4 (emergencia 72 h) y sinérgico con El Burgo de Ebro por debajo de límites RD 102/2011 | p.26–27 | Estación Alagón (Zona 2 Valle del Ebro) |
| `ind_residuos` | Capacidad gestión residuos no peligrosos | **0,98 t/año** (corregido del 9,74 erróneo) | p.22 | prtr |

## 4. Biodiversidad y suelo (módulo ambiental — joya de la corona)

| Dato | Valor | Ref. | Visualización |
|---|---|---|---|
| Hábitat prioritario | **HIC 1520* Estepas yesosas (Gypsophiletalia)** dentro de la parcela | p.20 | capa mapa + NLDE |
| Compensación | **Reposición 1:1 de HIC 1520* y 6220*** afectados | p.23 | contador en tiempo |
| Alondra ricotí | Emplazamiento parcialmente sobre área del futuro Plan de Conservación; especie "en peligro de extinción" en Catálogo Aragón | p.20 | capa + storytelling |
| Programa compensatorio | Conservación alondra ricotí, quirópteros (2 zonas), aguilucho cenizo, censo de avifauna anual, mejora de tendidos | p.24 | checklist de seguimiento |
| Red Natura 2000 | LIC ES2430091–1 "Planas y estepas de la margen derecha Ebro" a 3.439 m; sin afectación a integridad (conclusión oficial) | p.20, p.24 | buffer de mapa |
| IBA / cernícalo primilla | Parcial dentro de IBA "Belchite–Mediana" (103) y Plan de Protección del Cernícalo Primilla | p.24 | capa |
| Uso de suelo actual | ~3/4 pivots de riego o cultivo, ~1/4 vegetación natural ruderal | p.20 | NDVI Sentinel antes/después |
| Arqueología | seguimiento continuo de excavación; Canal Imperial BIC con perímetro de 3 m | (res. hidráulica 10/10/2025) | timeline |

## 5. Empleo y régimen (contraste con INE/Aragón OD)

| Dato | Valor | Ref. |
|---|---|---|
| Empleados fijos | **210 (30 por edificio)**, 3 turnos, 24×365 | p.42 |
| Alegación presentada por | Federación de Ecologistas en Acción (agua, CO₂, ruido, exposición conjunta) | p.6–7, p.14, p.28–29 |
| Informes cruzados | Ayto. Zaragoza (10/03/2025), DG Urbanismo (19/05/2025), CHE (vinculante, vertidos), Facultativo de Salud Pública, CGL Canal Imperial | p.8–13 |

## 6. Condiciones de la AAI (cond_* — rellenar el tracker F3)

Estructura del condicionado detectada (pág. 40 en adelante): 2.0 (condición de PIGA aprobado), 2.1 descripción, 2.2 Consumos (caudales máx. 4,3/11,5 l/s, volúmenes anuales, contadores), emisiones, ruido, residuos, seguimiento (PVA), características del vertido (CHE, control **bimestral**), caducidad y notificación. **Acción F3**: transcribir cada condición textualmente con su página → tabla `condicion` del SQLite.

## 7. Del PIGA (Fuente B, 200 págs) — extracciones de segunda pasada

- Normativa de parcelación, áreas de reparto, condiciones urbanísticas (p.~1064+: superficies por parcela y modificaciones de geometría).
- Justificación de la baja densidad de personal vs superficie (p.~1930) — excelente catch socioeconómico.
- Empalmes con PIGA El Espartal III (436.775,21 m²) y sector Acampo Marques (p.~1093–1120).
- Potenciales tensiones urbanísticas: cesiones, viales, estética flexible (art. 34, p.~1020).

## Clasificación para el dashboard

| Etiqueta | Significado |
|---|---|
| `reportado` | cifra firmada en la resolución → tarjeta estable |
| `modelado` | derivada por nosotros (PVGIS, equivalencias, escenarios) → tarjeta con badge |
| `pendiente` | hueco marcado (p. ej. concesión de riego en trámite ant CHE, Anexo VI balsa) → tarjeta con solicitud de seguimiento |
