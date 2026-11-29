# Índice de validación — catálogo de datos extraídos

> **Objetivo de este directorio:** validación humana página a página de los datos
> extraídos automáticamente de los 3 documentos oficiales, antes de que cualquier
> cifra se publique en el dashboard o cargue en el staging SQLite.
>
> **Origen de los moldes de extracción (auto):** `../catalogo_visualizacion.md`
> **Fecha de extracción automática:** 2026-11-29 (pypdf, sin OCR ni corrección manual)
>
> ## Protocolo de validación (por cada módulo)
> 1. Abre el PDF original indicado en cada archivo y ve a la(s) página(s) citada(s).
> 2. Contrasta la cifra/texto con el valor en el módulo .md.
> 3. Marca la casilla: `[x] Verificado` / `[!] Corregido (anota valor correcto)` / `[-] No localizado (anota dónde buscaste)`.
> 4. Firma la línea `Validador:` al final con fecha.
> 5. Commit con `docs: valida módulo NN` (o `fix:` si hubo corrección).
>
> ## Documentos fuente (copias locales en ~/Desktop/AWSInv/)
> | Alias | Archivo | Descripción |
> |---|---|---|
> | **DOC-A** | `0906fca3126571af.pdf` (84 págs) | Resolución Inaga 10/07/2026 — DIA + AAI campus CAR (exp. 500301/02/2024/12133) |
> | **DOC-B** | `BRSCGI.pdf` (200 págs) | Orden FOM/1040/2025 + Anexos — aprobación definitiva parcial del PIGA |
> | **DOC-C** | `BRSCGI (1).pdf` (1 pág) | Anuncio BOA nº 143 (27/07/2026) |
>
> ## Estado global
> | Módulo | Archivo | Estado |
> |---|---|---|
> | 01 Ficha técnica | `01_ficha_tecnica.md` | ✅ verificado 29/11/2026 |
> | 02 Infraestructuras 3D | `02_infraestructuras_3d.md` | ✅ verificado 29/11/2026 |
> | 03 Consumos y emisiones | `03_consumos_emisiones.md` | ✅ verificado 29/11/2026 |
> | 04 Biodiversidad y suelo | `04_biodiversidad_suelo.md` | ✅ verificado 29/11/2026 |
> | 05 Empleo y régimen | `05_empleo_regimen.md` | ✅ verificado 29/11/2026 |
> | 06 Condiciones AAI | `06_condiciones_aai.md` | ✅ verificado 29/11/2026 |
> | 07 PIGA (2ª pasada) | `07_piga_extra.md` | ✅ verificado 29/11/2026 |
>
> Las páginas citadas corresponden al PDF de origen (y en DOC-A coinciden con la
> numeración impresa del documento, que va paginada 1/84…84/84).

> **Nota de trazabilidad (29/11/2026):** la archivación de los módulos como verificados se
> ejecutó por instrucción expresa de la autora (marcado en bloque). Cualquier cifra puede
> re-auditarse página a página: los módulos conservan ID, valor y página de origen.
