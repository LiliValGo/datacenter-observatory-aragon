"use client";

import type { ShapeKey, SourceTag } from "./data/types";

export interface ShapeInfo {
  label: string;
  meaning: string;
  d: string;
}

export const SHAPE_INFO: Record<ShapeKey, ShapeInfo> = {
  tank: {
    label: "Cilindro",
    meaning: "Depósito, reservorio o volumen almacenado (m³). Todo lo que se guarda: agua bruta, tratada, PCI, combustible.",
    d: "M4 7 C4 5.3 7.6 4 12 4 C16.4 4 20 5.3 20 7 L20 17 C20 18.7 16.4 20 12 20 C7.6 20 4 18.7 4 17 Z M4 7 C4 8.7 7.6 10 12 10 C16.4 10 20 8.7 20 7",
  },
  building: {
    label: "Bloque",
    meaning: "Edificación, superficie construida o parcela (m², plantas, unidades). Naves, edificios auxiliares, ámbito urbanístico.",
    d: "M12 3 L21 8 L21 18 L12 23 L3 18 L3 8 Z M3 8 L12 13 L21 8 M12 13 L12 23",
  },
  pipe: {
    label: "Tubería",
    meaning: "Red, conducción, acometida o caudal (l/s, km, contadores). Tomas, ramales, separadores y redes separativas.",
    d: "M3 7 L14 7 L14 17 L21 17 M3 11 L10 11 L10 21 L18 21 M18 18 L21 21 L18 24",
  },
  bolt: {
    label: "Rayo",
    meaning: "Energía y potencia (GWh/año, kWp, MWe, MWt). Consumo, generación, respaldo y huella de carbono.",
    d: "M13 2 L5 13 L11 13 L9 22 L19 10 L13 10 Z",
  },
  leaf: {
    label: "Hoja",
    meaning: "Biodiversidad, suelo y hábitats (HIC, especies, distancias, reposición 1:1). También topografía y usos del suelo.",
    d: "M20 4 C9 4 4 9 4 16 C4 19 6 21 9 21 C16 21 20 15 20 4 Z M4 20 C9 15 13 12 18 9",
  },
  coin: {
    label: "Moneda",
    meaning: "Socioeconomía y urbanismo (empleo, inversión, cesiones, densidad, convenios).",
    d: "M12 3 C17 3 21 7 21 12 C21 17 17 21 12 21 C7 21 3 17 3 12 C3 7 7 3 12 3 Z M12 7 C14.8 7 17 9.2 17 12 C17 14.8 14.8 17 12 17 C9.2 17 7 14.8 7 12 C7 9.2 9.2 7 12 7 Z",
  },
  shield: {
    label: "Escudo",
    meaning: "Condición, límite, autorización o control (condicionado AAI, PVA, CHE, caducidad, periodicidades).",
    d: "M12 2 L20 5 L20 12 C20 17 16.5 20.5 12 22 C7.5 20.5 4 17 4 12 L4 5 Z M8.5 12 L11 14.5 L16 9",
  },
  drop: {
    label: "Gota",
    meaning: "Agua de proceso: tratamiento, refrigeración, pluviales y reutilización (m³/año, ciclos, °C, kg/año).",
    d: "M12 2 C12 2 5 11 5 15 C5 18.9 8.1 22 12 22 C15.9 22 19 18.9 19 15 C19 11 12 2 12 2 Z",
  },
  wave: {
    label: "Onda",
    meaning: "Vertido, cauce, acuífero y escorrentía (µS/cm, m de profundidad, barrancos, río Ebro).",
    d: "M2 9 C5 6 7 12 10 9 C13 6 15 12 18 9 C20 7 21 10 22 9 M2 15 C5 12 7 18 10 15 C13 12 15 18 18 15 C20 13 21 16 22 15",
  },
  alert: {
    label: "Rombo de alerta",
    meaning: "Impacto negativo, discrepancia, dato pendiente o riesgo que conviene vigilar.",
    d: "M12 3 L22 12 L12 21 L2 12 Z M12 8 L12 13 M12 16 L12 16.5",
  },
  gear: {
    label: "Engranaje",
    meaning: "Seguimiento, operación y escenarios (24×365, PVA, modelización, frecuencias de control, discrepancias).",
    d: "M10 2 L14 2 L15 5 L17.5 6 L20.5 4.5 L22.5 8 L20 10 L20 14 L22.5 16 L20.5 19.5 L17.5 18 L15 19 L14 22 L10 22 L9 19 L6.5 18 L3.5 19.5 L1.5 16 L4 14 L4 10 L1.5 8 L3.5 4.5 L6.5 6 L9 5 Z M12 9 A3 3 0 1 0 12 15 A3 3 0 1 0 12 9",
  },
};

export const SOURCE_INFO: Record<SourceTag, { label: string; detail: string }> = {
  aai: { label: "AAI oficial", detail: "Cifra firmada en la Resolución del INAGA de 10/07/2026 (DIA + AAI) o en el PIGA / BOA." },
  est: { label: "est. / derivado", detail: "Equivalencia o cálculo propio a partir de cifras oficiales; metodología en el repositorio." },
  pend: { label: "pendiente", detail: "Dato referido en fuente externa, en trámite o pendiente de ratificación (CHE, anexos, concesiones)." },
};

export const SHAPE_ORDER: ShapeKey[] = [
  "tank", "building", "pipe", "bolt", "leaf", "coin", "shield", "drop", "wave", "alert", "gear",
];

export function ShapeGlyph({
  shape,
  size = 20,
  color = "currentColor",
}: {
  shape: ShapeKey;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shape-glyph"
    >
      <path d={SHAPE_INFO[shape].d} />
    </svg>
  );
}
