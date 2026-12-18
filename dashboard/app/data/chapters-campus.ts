import type { Chapter } from "./types";

export const chaptersCampus: Chapter[] = [
  {
    id: "campus",
    n: "00",
    tab: "00 · Campus",
    title: "Campus · Centro de datos CAR (ZAZ102)",
    subtitle: "Infraestructura de las 7 naves de datos",
    intro:
      "El centro de datos CAR (ZAZ102), en La Cartuja Baja, levanta siete naves de datos —seis grandes y la pequeña B— sobre 167.035 m² de parcela, con 151.835 m² construidos y 15.200 m² de pavimento. Un edificio de control con presencia 24/7/365, 252 plazas de aparcamiento y 210 trabajadores en tres turnos completan la infraestructura que sostiene los 3.279,97 GWh/año de consumo autorizado.",
    accent: "#a78bfa",
    shape: "building",
    subsections: [
      {
        id: "campus-naves",
        n: "0.1",
        title: "Las 7 naves",
        subtitle: "A, C, D, E, F (grandes), G (la mayor), B (pequeña)",
        intro:
          "Siete naves A–G concentran la superficie construida: seis grandes y la pequeña B, con G como la mayor. Se asientan en 167.035 m² de parcela y suman 151.835 m² de construcciones más 15.200 m² de pavimento, con un edificio de control y 252 plazas para 210 trabajadores en tres turnos.",
        figure: "computer",
        shape: "building",
        readout: "7 naves · 151.835 m²",
        data: [
          { k: "Naves de datos", v: "7 (6 grandes + 1 pequeña)", shape: "building", src: "aai", ref: "DOC-A p.41" },
          { k: "Naves grandes", v: "A, C, D, E, F, G (la mayor)", shape: "building", src: "aai", ref: "DOC-A p.41" },
          { k: "Construcciones principales", v: "151.835 m²", shape: "building", src: "aai", ref: "DOC-A p.41" },
          { k: "Parcela ocupada", v: "167.035 m²", shape: "building", src: "aai", ref: "DOC-A p.41" },
          { k: "Pavimento", v: "15.200 m²", shape: "building", src: "aai", ref: "DOC-A p.41" },
          { k: "Trabajadores", v: "210 (3 turnos, 30 por edificio)", shape: "coin", src: "aai", ref: "DOC-A p.11" },
          { k: "Aparcamientos reservados", v: "252 plazas", shape: "coin", src: "aai", ref: "DOC-A p.11" },
          { k: "Consumo autorizado", v: "3.279,97 GWh/año", shape: "bolt", src: "aai", ref: "AAI pág. 30" },
        ],
        highlights: [
          { label: "Huella construida", value: "151.835 m²", detail: "Construcciones principales dentro de una parcela de 167.035 m²; otros 15.200 m² son viales y aceras.", shape: "building" },
          { label: "Baja ocupación humana", value: "210 trabajadores", detail: "Tres turnos de 30 por edificio; el Plan de Interés General de Aragón (PIGA) justifica el módulo especial de aparcamiento por la escasa presencia de personal.", shape: "coin" },
        ],
        impacts: {
          pos: ["La edificabilidad autorizada de 195.000,00 m² no se agota: el proyecto queda por debajo del techo urbanístico.", "252 plazas interiores evitan ocupar viario público con aparcamiento."],
          neg: ["151.835 m² de construcciones y 15.200 m² de pavimento transforman de forma permanente suelo rústico agrícola.", "La densidad derivada de ~0,13 trabajadores por 1.000 m² evidencia una ocupación humana mínima frente a la magnitud de la obra."],
        },
        nota: "Las superficies por edificio del modelo 3D suman 128.402 m² [est] frente a los 151.835 m² oficiales; se conserva la cifra de la resolución.",
        fuentes: "DOC-A p.11, p.41 · PIGA Orden FOM/1040/2025 · AAI pág. 30",
      },
      {
        id: "campus-interior",
        n: "0.2",
        title: "Interior de una nave de datos",
        subtitle: "Racks, salas de baterías, climatización y envolvente térmica",
        intro:
          "Cada nave organiza un data hall con racks y baterías de litio, una sala de baterías de repuesto, cuartos eléctricos con baterías de ácido-plomo del sistema de alimentación ininterrumpida (SAI) y administración. Las unidades de tratamiento de aire (AHU) se sitúan a ambos lados del data hall como envolvente térmica, con enfriamiento libre (free cooling) la mayor parte del año y paneles evaporativos de cinco ciclos cuando la temperatura exterior supera 29,4 °C.",
        figure: "boxModel",
        shape: "gear",
        readout: "29,4 °C · 5 ciclos",
        data: [
          { k: "Sala de datos", v: "Racks con baterías de litio", shape: "gear", src: "aai", ref: "DOC-A p.43" },
          { k: "Sala de baterías de repuesto", v: "Baterías de repuesto del sistema de alimentación ininterrumpida (SAI)", shape: "gear", src: "aai", ref: "DOC-A p.43" },
          { k: "Cuartos eléctricos", v: "Baterías de ácido-plomo y administración", shape: "gear", src: "aai", ref: "DOC-A p.43" },
          { k: "Climatización habitual", v: "Enfriamiento libre (free cooling) con aire exterior", shape: "bolt", src: "aai", ref: "DOC-A p.43" },
          { k: "Umbral de activación", v: "29,4 °C de temperatura exterior", shape: "bolt", src: "aai", ref: "AAI pág. 43" },
          { k: "Refuerzo térmico", v: "Paneles evaporativos, 5 ciclos de concentración", shape: "drop", src: "aai", ref: "AAI pág. 43" },
          { k: "Envolvente térmica", v: "Unidades de tratamiento de aire (AHU) a ambos lados del data hall", shape: "building", src: "aai", ref: "DOC-A p.43" },
        ],
        highlights: [
          { label: "Activación hídrica", value: "29,4 °C", detail: "Por encima de este umbral los paneles evaporativos consumen agua de forma directa.", shape: "bolt" },
          { label: "Continuidad", value: "Sistema de alimentación ininterrumpida (SAI)", detail: "Baterías de litio en racks y de ácido-plomo en cuadros eléctricos sostienen la carga ante un corte de red.", shape: "shield" },
        ],
        impacts: {
          pos: ["El enfriamiento libre evita consumo de agua de refrigeración la mayor parte del año.", "Las unidades de tratamiento de aire (AHU) a ambos lados del data hall y el sistema de alimentación ininterrumpida (SAI) acotan la dependencia térmica y eléctrica."],
          neg: ["Las olas de calor por encima de 29,4 °C incrementan el consumo en meses críticos.", "El umbral de refrigeración de 29,4 °C no coincide con el de 29 °C que define el periodo de vertido de mayo a septiembre."],
        },
        nota: "El umbral de 29,4 °C activa el agua de refrigeración; el de 29 °C define el periodo de vertido. Son magnitudes distintas.",
        fuentes: "DOC-A p.43 · AAI págs. 43, 59",
      },
      {
        id: "campus-perimetro",
        n: "0.3",
        title: "Perímetro de cada nave",
        subtitle: "27 grupos electrógenos, depósitos y chimeneas por nave",
        intro:
          "En el perímetro de cada nave se disponen 27 grupos electrógenos (26 de tipo 1 y 1 de tipo 3), que suman 72,8 MWe por nave, con sus depósitos de combustible y una chimenea de expulsión de 15 m × 0,6 m. Los depósitos combinan 18 m³ / 5 m³ por grupo con 3 × 677 m³ / 3 × 381 m³, y cuentan con contención al 110 % y detección de fugas.",
        figure: "powerStation",
        shape: "alert",
        readout: "27 grupos · 72,8 MWe",
        data: [
          { k: "Grupos por nave", v: "27 (26 tipo 1 + 1 tipo 3)", shape: "alert", src: "aai", ref: "DOC-A p.43" },
          { k: "Potencia por nave", v: "72,8 MWe", shape: "bolt", src: "est", ref: "Imagen · 26 × 2,8 MWe" },
          { k: "Tipo 1", v: "2,8 MWe / 7,86 MWt", shape: "bolt", src: "aai", ref: "AAI pág. 51" },
          { k: "Chimenea", v: "15 m × 0,6 m", shape: "pipe", src: "aai", ref: "DOC-A p.70" },
          { k: "Depósitos por grupo", v: "18 m³ / 5 m³", shape: "tank", src: "aai", ref: "DOC-A p.46" },
          { k: "Depósitos adicionales", v: "3 × 677 m³ / 3 × 381 m³", shape: "tank", src: "aai", ref: "DOC-A p.46" },
          { k: "Contención", v: "110 % y detección de fugas", shape: "shield", src: "aai", ref: "DOC-A p.46" },
        ],
        highlights: [
          { label: "Redundancia por nave", value: "27 grupos", detail: "26 tipo 1 y 1 tipo 3 por nave sostienen la carga si cae la red pública.", shape: "alert" },
          { label: "Seguridad del combustible", value: "110 %", detail: "Contención al 110 % y detección de fugas en los depósitos de doble pared.", shape: "shield" },
        ],
        impacts: {
          pos: ["La contención al 110 % y la detección de fugas reducen el riesgo de derrames de gasóleo o HVO en parcela.", "La redundancia por nave evita que un único fallo de red detenga toda la operación."],
          neg: ["Los 184 focos de combustión del conjunto y las chimeneas de 15 m tensionan la calidad del aire y el ruido del entorno.", "27 grupos por nave frente a los 118/184 del expediente muestran discrepancias entre el esquema y la autorización."],
        },
        nota: "72,8 MWe por nave es un derivado de 26 × 2,8 MWe; el expediente declara 184 grupos y 498,76 MWe para el conjunto.",
        fuentes: "DOC-A p.43, p.46, p.70 · AAI págs. 51, 71–72 · Imagen del campus",
      },
      {
        id: "campus-comun",
        n: "0.4",
        title: "Infraestructura común del campus",
        subtitle: "Subestaciones, planta de tratamiento, reservorios, refrigeración y aparcamiento",
        intro:
          "Cinco infraestructuras sirven al conjunto: dos subestaciones eléctricas que transforman y reparten la energía de red, la Planta de Tratamiento de Agua (PTA) con dos grupos tipo 3, dos reservorios de agua bruta de 142.540 m³, el sistema de agua para refrigeración que capta del Canal Imperial de Aragón y distribuye a las naves, y la red de aparcamiento de 252 plazas junto al edificio de control.",
        figure: "gradientDescent",
        shape: "pipe",
        readout: "142.540 m³",
        data: [
          { k: "Subestaciones eléctricas", v: "2 (transforman y reparten la energía de red)", shape: "bolt", src: "aai", ref: "DOC-A p.41" },
          { k: "Planta de Tratamiento de Agua", v: "Planta de Tratamiento de Agua (PTA) con 2 grupos tipo 3", shape: "gear", src: "aai", ref: "DOC-A p.41" },
          { k: "Reservorios de agua bruta", v: "2 · 142.540 m³", shape: "tank", src: "aai", ref: "DOC-A p.43, p.46" },
          { k: "Captación", v: "Canal Imperial de Aragón", shape: "wave", src: "aai", ref: "AAI pág. 45" },
          { k: "Distribución", v: "Agua para refrigeración a las naves", shape: "pipe", src: "aai", ref: "AAI pág. 43" },
          { k: "Red de aparcamiento", v: "252 plazas", shape: "coin", src: "aai", ref: "DOC-A p.11" },
          { k: "Edificio de control", v: "24/7/365", shape: "shield", src: "aai", ref: "DOC-A p.41" },
        ],
        highlights: [
          { label: "Almacenamiento común", value: "142.540 m³", detail: "Dos reservorios de agua bruta que amortiguan la estacionalidad de la captación del canal.", shape: "tank" },
          { label: "Servicio continuo", value: "24/7/365", detail: "El edificio de control y las dos subestaciones sostienen la operación ininterrumpida del campus.", shape: "shield" },
        ],
        impacts: {
          pos: ["La infraestructura común concentra servicios en parcela y evita cargar las redes municipal y de saneamiento con nuevas acometidas dispersas.", "Los dos reservorios desacoplan el campus de la disponibilidad estival del Canal Imperial."],
          neg: ["Dos subestaciones propias y la Planta de Tratamiento de Agua (PTA) concentran infraestructura crítica en La Cartuja Baja.", "La captación para refrigeración se suma a la competencia con el regadío en los meses de mayor estrés hídrico."],
        },
        nota: "142.540 m³ es la suma derivada de 71.475,5 y 71.065,1 m³; la imagen redondea a 142.540 m³.",
        fuentes: "DOC-A p.11, p.41, p.43, p.46 · AAI págs. 43, 45 · Imagen del campus",
      },
    ],
  },
];
