export type ShapeKey =
  | "tank"
  | "building"
  | "pipe"
  | "bolt"
  | "leaf"
  | "coin"
  | "shield"
  | "drop"
  | "wave"
  | "alert"
  | "gear";

export type FigureKey =
  | "mutex"
  | "processPump"
  | "dns"
  | "messageQueue"
  | "rateLimiter"
  | "bloomFilter"
  | "mergeSort"
  | "gitMerge"
  | "binarySearch"
  | "sampling"
  | "seasons"
  | "powerStation"
  | "afterburner"
  | "reactor"
  | "foundry"
  | "glassFurnace"
  | "forge"
  | "plasmaCutter"
  | "tokamak"
  | "computer"
  | "boxModel"
  | "bTree"
  | "gradientDescent"
  | "publicKey"
  | "watch"
  | "markSweep"
  | "flexGrow"
  | "tcpHandshake"
  | "hashMap"
  | "lruCache"
  | "debounce"
  | "easing"
  | "canalImperial"
  | "redMunicipalZaragoza"
  | "poligonoEmpresarium"
  | "captacionPluvial"
  | "separacionHidrocarburos"
  | "balsaRegulacion"
  | "reservoriosAguaBruta"
  | "entradasComplementarias"
  | "plantaTratamiento"
  | "clarificacion"
  | "tanqueIntermedio1"
  | "ultrafiltracion"
  | "tanqueIntermedio2"
  | "osmosisInversa"
  | "almacenamientoAguaTratada"
  | "respaldoElectrico"
  | "cabeceraAguaTratada"
  | "refrigeracionEvaporacionIndirecta"
  | "depositosServicio"
  | "panelesEvaporativos"
  | "ahusNaves"
  | "redDomestica"
  | "proteccionIncendios"
  | "redesSeparativas"
  | "aguasSanitarias"
  | "redSaneamiento"
  | "rechazoOsmosis"
  | "sobrellenadoReservorios"
  | "barrancoCasetas"
  | "rioEbro";

export type SourceTag = "aai" | "est" | "pend";

export interface DataRow {
  k: string;
  v: string;
  shape: ShapeKey;
  src?: SourceTag;
  ref?: string;
}

export interface Highlight {
  label: string;
  value: string;
  detail: string;
  shape: ShapeKey;
}

export interface Impacts {
  pos: string[];
  neg: string[];
}

export interface Subsection {
  id: string;
  n: string;
  title: string;
  subtitle: string;
  intro: string;
  figure: FigureKey;
  shape: ShapeKey;
  readout: string;
  data: DataRow[];
  highlights: Highlight[];
  impacts: Impacts;
  nota: string;
  fuentes: string;
  correspondencia?: string;
}

export interface Chapter {
  id: string;
  n: string;
  tab: string;
  title: string;
  subtitle: string;
  intro: string;
  accent: string;
  shape: ShapeKey;
  subsections: Subsection[];
}
