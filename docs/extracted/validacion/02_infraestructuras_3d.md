# Módulo 02 — Infraestructuras (entrada para la escena 3D)

> Fuente: **DOC-A**, apartado 2.1 "Descripción de la instalación" (pág. 40–43) y
> descripción de grupos generadores (pág. 72–73). Verificación recomendada:
> además de la cifra, anota si hay dimensiones/alturas adicionales por edificio.

| ID | Elemento | Valor extraído | Página | 3D | Verificación |
|---|---|---|---|---|---|
| IN-01 | Edificios de datos | **7, una planta** (A–G: 6 grandes + 1 pequeño B) | 41, 71 | extrusión | [x] |
| IN-02 | Edificios de archivo | **2** | 41 | extrusión | [x] |
| IN-03 | Edificio de control | **1** | 41 | extrusión | [x] |
| IN-04 | Planta de agua | **1** (pretratamiento + tratamiento) | 41 | extrusión | [x] |
| IN-05 | Garita de seguridad | **1** en entrada | 41 | detalle | [x] |
| IN-06 | Subestaciones | **2** | 41 | extrusión | [x] |
| IN-07 | Reservorios de agua | **2** (abastecimiento por conducción de 4,6 km desde red) | 42–43 | cilindro | [x] |
| IN-08 | Planta FV flotante | **5.750 kW = 11.656 módulos × 590 Wp** sobre reservorios | 41–42 | paneles | [x] |
| IN-09 | Generadores diésel | **118 motores**: tipo 1 = 2,8 MWe (7,86 MWt) — 26 por edificio grande; tipo 2 = 1 MWe (3,69 MWt); tipo 3 = 880 kWe (2,52 MWt) en 2 subestaciones, edificio de control y archivos | 72–73 | contador/anim. | [x] |
| IN-10 | Potencia térmica total | **1.373,82 MWt** | 40, 72 | tarjeta | [x] |
| IN-11 | Potencia eléctrica total generadores | **≈ 498,76 MWe** | 72 | tarjeta | [x] |
| IN-12 | Depósitos de combustible | Belly tanks **18 m³** por generador principal (secundarios 5 m³); edificios grandes además **3 depósitos × 677 m³** | 43, 72 | cilindro | [x] |
| IN-13 | Torres de refrigeración/chimeneas | Edificios: **15 m altura, 0,6 m diámetro**; PTA: 6,3 m, 0,3 m | 72 | cilindro | [x] |
| IN-14 | Aparcamientos | **252 plazas** reservadas (edificios principales) | 11 | planos de suelo | [x] |
| IN-15 | Zonas valladas exteriores | Junto a cada edificio (tanques de suministro) | 43 | detalle | [x] |

## Notas técnicas para la escena 3D (no validar contra DOC-A)

- El emplazamiento tiene la forma de un recinto horizontal campus (una planta):
  volumen emisivo por edificio sugerido con la altura de las torres (15 m) como
  referencia de escala y no como altura real del edificio (no recogida en el doc).
- Si la validación no encuentra dimensiones de edificios: marcar en el 3D
  "volumen esquemático, altura estimada" — es honesto y evita dato fabricado.

Validador: LiliValGo (directiva de la autora — marcado en bloque)  Fecha: 29/11/2026
