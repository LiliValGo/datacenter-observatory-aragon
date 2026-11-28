# Registro de fuentes de datos

Toda fuente usada en el proyecto se registra aquí ANTES de implementar su conector.
Campos: id, fuente, qué da, licencia/términos, acceso, frecuencia, costo AWS, estado.

| id | Fuente | Qué aporta | Acceso | Licencia | Frecuencia | Estado |
|---|---|---|---|---|---|---|
| `esios` | Red Eléctrica (API ESIOS) | Demanda eléctrica Aragón, mix generación, intensidad CO₂ | API pública con token gratuito | Datos abiertos REE | horaria | ⬜ |
| `saih_che` | SAIH Confederación Hidrográfica del Ebro | Caudales, embalses, Canal Imperial | Web/descargas públicas | Abierta (verificar) | 10–15 min | ⬜ |
| `aemet` | AEMET OpenData | Temperatura, precipitación, índices sequía (SPI) | API con API key gratuita | Abierta con atribución | diaria | ⬜ |
| `ine` | INE | Paro, población, afiliaciones, PIB | Descargas + API | Abierta | mensual/anual | ⬜ |
| `aragon_od` | Aragón Open Data | Datasets autonómicos (energía, empleo, expedientes) | API/descargas | Abierta | variable | ⬜ |
| `sentinel2` | Copernicus Sentinel-2 (Open Data en S3, Earth Search) | NDVI / cambio de uso de suelo Acampo Arpal | bucket público (AWS Open Data) | Libre (Copernicus) | ~quincenal | ⬜ |
| `corine` | CORINE Land Cover | Cambio de uso del suelo 2018→ | Descarga | Libre con atribución | anual | ⬜ |
| `inaga_docs` | Expedientes INAGA (BOA/INAREIA) | AAI, EsIA, condiciones, consumos autorizados | BOA público + solicitud de acceso administrativa | Documento administrativo | puntual | ⬜ por solicitar |
| `piga_diga` | DGA — PIGA/DIGA | Planos del ámbito, compromisos inversión/empleo | BOA público + solicitud de acceso administrativa | Documento administrativo | puntual | ⬜ por solicitar |
| `ayto_zgz` | Ayuntamiento Zaragoza | Licencias, urbanización | Solicitud de acceso administrativa | Documento administrativo | puntual | ⬜ por solicitar |
| `che_concesiones` | CHE | Concesiones agua, vertidos, volúmenes máximos | Solicitud de acceso administrativa | Documento administrativo | puntual | ⬜ por solicitar |

## Reglas de citación en el dashboard

Cada indicador mostrado lleva: fuente, fecha de consulta y URL (o referencia al
expediente administrativo). Datos de prensa solo se usan si no existe fuente
primaria, y se etiquetan como "reportado por [medio], fecha".
