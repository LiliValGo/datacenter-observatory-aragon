# Registro de fuentes de datos

Registro de las fuentes **efectivamente utilizadas** en el dashboard productivo.
Campos: id, fuente, qué aporta, acceso, licencia/términos, ubicación en el repo, estado.

| id | Fuente | Qué aporta | Acceso | Ubicación | Estado |
|---|---|---|---|---|---|
| `inaga_aai` | Resolución INAGA de 10/07/2026 (DIA + AAI, 84 págs.) | Denominación CAR (ZAZ102), condicionado, consumos, vertidos, emisiones, ruido, residuos, biodiversidad | BOA público | `docs/extracted/resolucion_inaga_aai_car_2026-07-10.md` | ✅ usada |
| `piga` | Orden FOM/1040/2025, PIGA «Ampliación Región AWS Zaragoza» | Ámbito, parcelación, cesiones, convenios, superficies | BOA nº 163 | `docs/extracted/orden_piga_ampliacion_aws_2025-08-22.md` | ✅ usada |
| `boa_143` | Anuncio BOA nº 143 de 27/07/2026 | Publicación de la resolución, CSV, expediente | BOA público | `docs/extracted/anuncio_boa_143_2026-07-27.md` | ✅ usada |
| `catalogo` | Catálogo de visualización | Inventario de cifras y Referencias de página | Derivado del corpus | `docs/extracted/catalogo_visualizacion.md` | ✅ usada |
| `validacion` | Módulos 01–07 de validación | Ficha técnica, infraestructuras, consumos/emisiones, biodiversidad/suelo, empleo, condiciones AAI, PIGA extra | Derivado del corpus | `docs/extracted/validacion/*.md` | ✅ usada |
| `dataset` | Dataset trazado del dashboard | Registros con fuente y página por cifra | Derivado del corpus | `dashboard/app/data/dataset.json` | ✅ usada |
| `campos` | Campos de infraestructura 3D | Superficies y alturas estimadas por edificio | Derivado del corpus | `dashboard/app/data/campos.json` | ✅ usada (marcado `[est]`) |
| `imagen_campus` | Imagen ilustrativa «CAR Data Center Campus» | 7 naves A–G, interior, perímetro, infraestructura común, datos clave | Referencia visual aportada | Figuras y tarjetas del capítulo 01 | ✅ usada |

## Alcance de las fuentes

**No se añadieron capas adicionales de otras fuentes**: no hay conectores a APIs (ESIOS,
AEMET, SAIH-CHE, INE, Aragón Open Data, Sentinel-2, CORINE), ni zonas bronze/silver/gold,
ni servicios de ingesta o transformación en AWS. Las fuentes planificadas en la versión
anterior de este registro (`esios`, `aemet`, `ine`, `sentinel2`, `corine`, `che_concesiones`,
`ayto_zgz`, …) **no se implementaron** y no forman parte del producto.

El contenido del dashboard sale de los módulos versionados `dashboard/app/data/chapters-*.ts`
(`chapters-campus.ts`, `chapters-agua.ts`, `chapters-energia.ts` y `chapters-territorio.ts`
como fuente de trazabilidad, fuera de navegación), construidos a partir del corpus anterior.

## Reglas de citación en el dashboard

Cada dato mostrado lleva una etiqueta de procedencia —`AAI oficial`, `est. / derivado` o
`pendiente`— y, cuando aplica, la Referencia de página (`AAI pág. 45`, `DOC-A p.41`,
`DOC-B pp.17, 107`, etc.). Las discrepancias y los valores derivados se declaran como
tales. Los documentos crudos de `docs/extracted/` son inmutables (append-only).
