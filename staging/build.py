#!/usr/bin/env python3
"""Build the staging SQLite database from validated extracted data.

All figures are sourced from the official documents (DOC-A: INAGA resolution
10/07/2026; DOC-B: PIGA order FOM/1040/2025) with the source page for audit drill-down.
Badge vocabulary: reported | modeled | pending.
"""
import sqlite3
import pathlib

DB = pathlib.Path(__file__).parent / "staging.sqlite3"
if DB.exists():
    DB.unlink()

con = sqlite3.connect(DB)
c = con.cursor()

c.executescript("""
CREATE TABLE documento (
  id TEXT PRIMARY KEY, alias TEXT, archivo TEXT, paginas INTEGER, fecha_doc TEXT, resumen TEXT
);
CREATE TABLE indicador (
  id TEXT PRIMARY KEY, modulo TEXT, nombre TEXT, valor TEXT, valor_num REAL, unidad TEXT,
  pagina INTEGER, badge TEXT CHECK (badge IN ('reported','modeled','pending')),
  contraste_publico TEXT, doc_id TEXT REFERENCES documento(id), etiqueta_es TEXT
);
CREATE TABLE infraestructura (
  id TEXT PRIMARY KEY, elemento_es TEXT, cantidad TEXT, detalle TEXT,
  pagina INTEGER, tipo_3d TEXT, doc_id TEXT
);
CREATE TABLE condicion (
  id TEXT PRIMARY KEY, apartado TEXT, pagina INTEGER, tipo TEXT,
  resumen_es TEXT, texto_literal TEXT, estado TEXT
);
CREATE TABLE fase (
  id TEXT PRIMARY KEY, fecha TEXT, tipo TEXT, hito_es TEXT, fuente TEXT
);
CREATE TABLE referencia (
  indicador_id TEXT REFERENCES indicador(id), doc_id TEXT, pagina INTEGER, fragmento TEXT
);
CREATE INDEX idx_ref_ind ON referencia(indicador_id);
""")

c.executemany("INSERT INTO documento VALUES (?,?,?,?,?,?)", [
    ("DOC-A", "Resolución Inaga DIA+AAI CAR", "0906fca3126571af.pdf", 84, "2026-07-10",
     "DIA y AAI del centro de datos CAR (ZAZ102), exp. INAGA 500301/02/2024/12133"),
    ("DOC-B", "Orden PIGA FOM/1040/2025", "BRSCGI.pdf", 200, "2025-08-22",
     "Aprobación definitiva parcial del PIGA 'Ampliación Región AWS Aragón' (BOA 163, 25/08/2025)"),
    ("DOC-C", "Anuncio BOA 143", "BRSCGI (1).pdf", 1, "2026-07-27",
     "Extracto BOA de la Resolución Inaga del campus CAR"),
])

c.executemany("INSERT INTO indicador VALUES (?,?,?,?,?,?,?,?,?,?,?)", [
    ("FT-05","ficha","Coordenadas UTM ETRS89 30N","X=683.142, Y=4.604.428",None,"UTM m",40,"reported","Catastro / visor INFOSIG","DOC-A","Referencia espacial del campus"),
    ("FT-06","ficha","Superficie del conjunto","1.285.490,95",1285490.95,"m2",41,"reported","Catastro","DOC-A","Ámbito del centro CAR"),
    ("FT-07","ficha","Parcela ocupada por CAR","167.035",167035,"m2",41,"reported","Catastro","DOC-A","151.835 construcciones + 15.200 pavimento"),
    ("CO-01","agua","Agua doméstica (red Empresarium)","5.311",5311,"m3/año",9,"reported","Ayto. Zaragoza / SAIH","DOC-A","Caudal máx 4,3 l/s con válvula reguladora"),
    ("CO-01b","agua","Caudal máx. detracción doméstica","4,3",4.3,"l/s",9,"reported","Ayto. Zaragoza","DOC-A","Límite de nivel de servicio de red"),
    ("CO-02","agua","Agua industrial","204.697",204697,"m3/año",10,"reported","CHE (Canal Imperial)","DOC-A","Caudal máx 11,5 l/s; red municipal + toma Canal"),
    ("CO-02b","agua","Caudal máx. detracción industrial","11,5",11.5,"l/s",10,"reported","Ayto. Zaragoza","DOC-A","Válvula reguladora obligatoria"),
    ("CO-03","agua","Balsa de regulación ( Canal Imperial)","190.297",190297,"m3",20,"pending","CHE — resolución hidráulica 10/10/2025","DOC-A","Capacidad referida; ratificar con resolución exterior"),
    ("CO-06","energia","Consumo eléctrico anual","3.279,97",3279.97,"GWh/año",51,"reported","REE ESIOS (demanda Aragón)","DOC-A","Cifra firmada en la resolución"),
    ("CO-07","energia","Combustible mantenimiento generadores","328",328,"m3/año",51,"reported","PRTR","DOC-A","Gasóleo + HVO renovable (pruebas)"),
    ("CO-08","energia","Consumo en emergencia","texto pág. 51–52",None,"m3/año",51,"pending","PRTR","DOC-A","Capturar literal al transcribir"),
    ("CO-09","energia","Producción FV autoconsumo estimada","~8,3",8.3,"GWh/año",None,"modeled","PVGIS EC","DOC-A","5.750 kWp; ~1.450 kWh/kWp en Zaragoza"),
    ("IN-10","energia","Potencia térmica instalada","1.373,82",1373.82,"MWt",40,"reported","IPPC grupo 1.1.a","DOC-A","Total grupos de reserva diésel"),
    ("IN-11","energia","Potencia eléctrica generadores","498,76",498.76,"MWe",72,"reported","—","DOC-A","Suma de los 118 motores"),
    ("IN-08","energia","Planta FV flotante","5.750 kWp (11.656 mód. × 590 Wp)",5750,"kWp",41,"reported","PVGIS","DOC-A","Sobre reservorios de agua bruta"),
    ("CO-10","ruido","Objetivos acústicos (uso industrial)","75 día / 65 noche",None,"dBA",31,"reported","RD 1367/2007","DOC-A","3 escenarios + sinérgico modelizados"),
    ("CO-13","aire","Escenarios 1–3 calidad del aire","sin superaciones",None,"—",26,"reported","RD 102/2011, est. Alagón","DOC-A","Contribución casi nula"),
    ("CO-14","aire","Escenario 4 + sinérgico","bajo límites",None,"—",27,"reported","RD 102/2011; RN2000 RD 102/2011","DOC-A","72 h; NO2 apreciable pero legal"),
    ("CO-15","aire","Horas/año permisibles (estudio UK)","por extraer",None,"h/año",26,"pending","Método UK hipergeométrico","DOC-A","Extraer cifra literal"),
    ("CO-17","residuos","Gestión residuos no peligrosos","0,98",0.98,"t/año",22,"reported","PRTR","DOC-A","Corregido desde 9,74 (errata)"),
    ("SO-01","socio","Empleo directo","210",210,"trabajadores",42,"reported","INE / Aragón OD","DOC-A","30 por edificio; 3 turnos 24×365"),
    ("BD-06","biodiversidad","LIC RN2000 más próximo","ES2430091-1 a 3.439 m",3439,"m",20,"reported","Natura2000 viewer EEA","DOC-A","Planas y estepas margen derecha Ebro"),
    ("BD-01","biodiversidad","HIC prioritario en parcela","1520* estepas yesosas",None,"—",20,"reported","MITECO HIC","DOC-A","Gypsophiletalia; reposición 1:1 (con 6220*)"),
    ("BD-03","biodiversidad","Alondra ricotí","área futura Plan de Conservación",None,"—",20,"reported","Catálogo Especies Amenazadas Aragón","DOC-A","En peligro de extinción"),
])

c.executemany("INSERT INTO infraestructura VALUES (?,?,?,?,?,?,?)", [
    ("IN-01","Edificios de datos","7 (una planta)","A–G; 6 grandes + 1 pequeño (B)",41,"extrusion","DOC-A"),
    ("IN-02","Edificios de archivo","2","archivo de datos",41,"extrusion","DOC-A"),
    ("IN-03","Edificio de control","1","—",41,"extrusion","DOC-A"),
    ("IN-04","Planta de tratamiento de agua","1","pretratamiento + tratamiento",41,"extrusion","DOC-A"),
    ("IN-05","Garita de seguridad","1","entrada",41,"detail","DOC-A"),
    ("IN-06","Subestaciones eléctricas","2","—",41,"extrusion","DOC-A"),
    ("IN-07","Reservorios de agua","2","conducción 4,6 km desde red",42,"cylinder","DOC-A"),
    ("IN-09","Generadores diésel de reserva","118","tipo1 2,8MWe×26/ed; tipo2 1MWe; tipo3 880kWe",72,"markers","DOC-A"),
    ("IN-12","Depósitos de combustible","belly 18 m³ + 3×677 m³/grandes","doble pared",43,"cylinder","DOC-A"),
    ("IN-13","Torres/chimeneas","15 m × 0,6 m (edificios)","PTA 6,3 m × 0,3 m",72,"cylinder","DOC-A"),
    ("IN-14","Aparcamientos","252 plazas","edificios principales",11,"ground","DOC-A"),
])

c.executemany("INSERT INTO condicion VALUES (?,?,?,?,?,?,?)", [
    ("C-00","2.0 Condición de PIGA",40,"vínculo","AAI sujeta a aprobación definitiva del PIGA","pendiente de transcripción","open"),
    ("C-01","2.1 Descripción instalación",41,"ficha","ficha técnica (módulos 01/02)","pendiente","open"),
    ("C-02","2.2 Consumos",45,"techos","techos de agua y contadores; imputación de consumos; llenado de balsa","pendiente","open"),
    ("C-03","2.3 Emisiones",None,"aire","mantenimiento de generadores y escenarios","pendiente","open"),
    ("C-04","Ruido",None,"acústica","medición periódica y medidas", "pendiente","open"),
    ("C-05","Vertidos",None,"agua","parámetros + control bimestral","pendiente","open"),
    ("C-06","Residuos",None,"residuos","corrección capacidad 0,98 t/año","pendiente","open"),
    ("C-07","Situaciones freq./accidentales",None,"accidents","protocolo fugas/vertidos","pendiente","open"),
    ("C-08","PVA",None,"monitoring","programa de vigilancia ambiental","pendiente","open"),
    ("C-09","Caducidad",None,"vigencia","plazo de la AAI","pendiente","open"),
])

c.executemany("INSERT INTO fase VALUES (?,?,?,?,?)", [
    ("F-01","2024-05-22","diga","Acuerdo DIGA de inversión de interés autonómico/general","BOA"),
    ("F-02","2024-06-10","diga","Publicación Orden EEI/579/2024 (BOA 111)","DOC-A p.1"),
    ("F-03","2024","suelo","Compra de 147,8 ha a Forestalia (prensa; confirmar)","prensa"),
    ("F-04","2024-12-04","piga","Orden FOM/1517/2024: aprobación inicial PIGA","DOC-A p.3"),
    ("F-05","2024-12-13","piga","BOA 241 publica aprobación inicial PIGA","DOC-A"),
    ("F-06","2025-01-24","informe","Informe municipal de aguas (Ayto. Zaragoza)","DOC-A p.9"),
    ("F-07","2025-05-19","informe","Informe de compatibilidad urbanística (DG Urbanismo)","DOC-A p.10"),
    ("F-08","2025-08-22","piga","Orden FOM/1040/2025: aprobación definitiva parcial PIGA","DOC-B"),
    ("F-09","2025-10-10","agua","Resolución ambiental infraestructura hidráulica exterior (Inaga)","prensa"),
    ("F-10","2026-07-10","aai","DIA + AAI del campus CAR","DOC-A"),
    ("F-11","2026-07-27","aai","BOA 143 publica la resolución","DOC-C"),
    ("F-12","2027-2031","obras","Obras edificios principales (prensa; confirmar)","prensa"),
    ("F-13","2031-2036","obras","Fases complementarias (prensa; confirmar)","prensa"),
])

c.executemany("INSERT INTO referencia VALUES (?,?,?,?)", [
    ("CO-06","DOC-A",51,"El consumo anual de electricidad para el desarrollo de la actividad es de 3.279,97 GWh/año."),
    ("CO-01","DOC-A",9,"El volumen anual solicitado por la empresa es de 5.311 m3/año"),
    ("CO-02","DOC-A",10,"el volumen anual solicitado es de 204.697 m3"),
    ("IN-10","DOC-A",40,"potencia térmica nominal total de 1.373,82 MWt"),
    ("SO-01","DOC-A",42,"empleará un total de 210 trabajadores (30 por edificio)"),
    ("BD-06","DOC-A",20,"ES2430091-1 LIC-Planas y estepas de la margen derecha del Ebro (a 3439 m)"),
    ("FT-05","DOC-A",40,"X=683.142, Y=4.604.428"),
])

con.commit()

# sanity check + summary
n = {t: c.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0]
     for t in ("documento","indicador","infraestructura","condicion","fase","referencia")}
print("Rows:", n)
for row in con.execute("SELECT id, nombre, valor, badge FROM indicador WHERE modulo='agua'"):
    print(row)
con.close()
print("DB:", DB, DB.stat().st_size, "bytes")
