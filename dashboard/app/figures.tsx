"use client";

import dynamic from "next/dynamic";
import type { Figure } from "anatomy-figures";
import type { FigureKey, ShapeKey } from "./data/types";
import { WATER_FIGURE_INFO, isWaterFigure } from "./waterFigures";

export { isWaterFigure };

export interface FigureInfo {
  name: string;
  machine: string;
  meaning: string;
  shape: ShapeKey;
}

export const FIGURE_INFO: Partial<Record<FigureKey, FigureInfo>> = {
  mutex: { name: "Mutex", machine: "Tanque y llave", meaning: "Dos bombas llenan un depósito: sin llave de interbloqueo ambas leen el mismo nivel y lo desbordan; con llave, solo quien la tiene puede leer y actuar. Representa el control de un recurso compartido: tanques, reservorios y caudales.", shape: "tank" },
  processPump: { name: "Process pump", machine: "Bomba de proceso", meaning: "Una bomba industrial mueve el fluido por el circuito. Representa redes hidráulicas, impulsión, tomas y conducciones.", shape: "pipe" },
  dns: { name: "DNS resolution", machine: "Tubos neumáticos", meaning: "Una consulta viaja por estaciones hasta resolver una dirección. Representa redes de abastecimiento y acometidas.", shape: "pipe" },
  messageQueue: { name: "Message queue", machine: "Pista de canicas", meaning: "Dos tolvas alimentan una rampa con un escapement que ordena el paso. Representa flujos separativos y redes interiores.", shape: "drop" },
  rateLimiter: { name: "Token bucket", machine: "Cubo de fichas", meaning: "Un cubo deja pasar solo lo que permiten las fichas acumuladas. Representa límites de caudal, techos de consumo y condicionado.", shape: "shield" },
  bloomFilter: { name: "Bloom filter", machine: "Máquina de frutas", meaning: "Tres rodillos deciden si una palabra pasa los filtros. Representa la cadena de filtración de la PTA.", shape: "drop" },
  mergeSort: { name: "Merge sort", machine: "Bastidor de campanas", meaning: "Una secuencia se separa y se vuelve a ordenar. Representa la separación y unión de flujos de agua.", shape: "wave" },
  gitMerge: { name: "Branch and merge", machine: "Rama y fusión", meaning: "Dos ramas vuelven a unirse en un tronco común. Representa la confluencia del vertido con el Ebro.", shape: "wave" },
  binarySearch: { name: "Binary search", machine: "Balanza de laboratorio", meaning: "Cada pesada descarta la mitad de las opciones. Representa la elección entre los dos barrancos candidatos.", shape: "alert" },
  sampling: { name: "Temperature", machine: "Ruleta", meaning: "Un mando reconfigura las probabilidades de cada resultado. Representa escenarios de modelización y muestreo.", shape: "gear" },
  seasons: { name: "Seasons", machine: "Estaciones", meaning: "La inclinación de la luz cambia la duración de los días. Representa la estacionalidad del consumo (junio, julio, agosto).", shape: "drop" },
  powerStation: { name: "Power station", machine: "Central eléctrica", meaning: "La generación y el transformador entregan potencia a la red. Representa el suministro eléctrico y las subestaciones.", shape: "bolt" },
  afterburner: { name: "Afterburner", machine: "Postquemador", meaning: "El combustible añadido produce un empuje extra y una llama. Representa los generadores diésel y la combustión de respaldo.", shape: "bolt" },
  reactor: { name: "Pool reactor", machine: "Reactor de piscina", meaning: "Un núcleo sumergido en agua se controla con barras. Representa la planta de tratamiento y el control de proceso.", shape: "gear" },
  foundry: { name: "Pouring steel", machine: "Colada de acero", meaning: "El metal fundido se vierte en un molde. Representa la obra civil y los materiales de construcción.", shape: "building" },
  glassFurnace: { name: "Glory hole", machine: "Horno de vidrio", meaning: "El material se reblandece dentro del horno antes de trabajarlo. Representa el tratamiento térmico y de proceso.", shape: "gear" },
  forge: { name: "Forge and hammer", machine: "Forja y martillo", meaning: "El martillo da forma a la pieza sobre el yunque. Representa el movimiento de tierras y la transformación del suelo.", shape: "building" },
  plasmaCutter: { name: "Plasma cutter", machine: "Cortador de plasma", meaning: "Un chorro corta la chapa con precisión. Representa desbroce, excavación y afección al suelo.", shape: "building" },
  tokamak: { name: "Tokamak shot", machine: "Tokamak", meaning: "El plasma confinado libera energía en un disparo. Representa la demanda eléctrica concentrada.", shape: "bolt" },
  computer: { name: "Desk computer", machine: "Ordenador de mesa", meaning: "La máquina que procesa y almacena datos. Representa las naves de datos y los edificios del campus.", shape: "building" },
  boxModel: { name: "Box model", machine: "Modelo de caja", meaning: "Capas concéntricas definen el tamaño de una caja. Representa superficies, parcelas y volumetría.", shape: "building" },
  bTree: { name: "B-tree index", machine: "Archivo rotativo de fichas", meaning: "Un índice ordena miles de fichas en cajones. Representa catastro, parcelación y áreas de reparto.", shape: "building" },
  gradientDescent: { name: "Gradient descent", machine: "Modelo de curvas de nivel", meaning: "Una superficie desciende hasta su punto más bajo. Representa topografía, suelo y escorrentía.", shape: "leaf" },
  publicKey: { name: "Public key", machine: "Caja de dos llaves", meaning: "Dos llaves distintas abren y cierran el mismo cofre. Representa autorizaciones concurrentes (INAGA + CHE).", shape: "shield" },
  watch: { name: "Watch movement", machine: "Movimiento de reloj", meaning: "El escape deja pasar el tiempo diente a diente, 24×365. Representa seguimiento, controles periódicos y PVA.", shape: "gear" },
  markSweep: { name: "Mark and sweep", machine: "Sintetizador modular", meaning: "Se marca lo que sobra y se limpia el resto. Representa residuos, purgas y limpieza de membranas.", shape: "alert" },
  flexGrow: { name: "flex-grow", machine: "Tornillo de banco", meaning: "El tornillo reparte el espacio disponible entre piezas. Representa cesiones, reparto de superficies y urbanismo.", shape: "coin" },
  tcpHandshake: { name: "TCP handshake", machine: "Teleférico de correo", meaning: "Antes de mover datos, los dos extremos confirman que escuchan. Representa conexiones a red y convenios.", shape: "pipe" },
  hashMap: { name: "Hash map collisions", machine: "Mesa de clasificación", meaning: "Cada clave cae en un casillero y las que coinciden se apilan. Representa inventarios de hábitats y especies.", shape: "leaf" },
  lruCache: { name: "LRU cache", machine: "Estantería", meaning: "Lo usado recientemente se mueve al frente; lo antiguo sale. Representa rotación de turnos y ocupación.", shape: "coin" },
  debounce: { name: "Debounce, throttle", machine: "Caja de música", meaning: "Un disco de pines decide cuándo suena cada llamada. Representa frecuencias de control y periodicidades.", shape: "gear" },
  easing: { name: "Easing curves", machine: "Banco de curvas", meaning: "La forma de la curva cambia la suavidad del movimiento. Representa rampas de consumo y modelización acústica.", shape: "bolt" },
};

type FigComponent = Figure;

const fig = (loader: () => Promise<{ default: Figure }>) =>
  dynamic(loader, { ssr: false, loading: () => null }) as FigComponent;

export const FIGURES: Partial<Record<FigureKey, FigComponent>> = {
  mutex: fig(() => import("anatomy-figures/mutex")),
  processPump: fig(() => import("anatomy-figures/process-pump")),
  dns: fig(() => import("anatomy-figures/dns")),
  messageQueue: fig(() => import("anatomy-figures/message-queue")),
  rateLimiter: fig(() => import("anatomy-figures/rate-limiter")),
  bloomFilter: fig(() => import("anatomy-figures/bloom-filter")),
  mergeSort: fig(() => import("anatomy-figures/merge-sort")),
  gitMerge: fig(() => import("anatomy-figures/git-merge")),
  binarySearch: fig(() => import("anatomy-figures/binary-search")),
  sampling: fig(() => import("anatomy-figures/sampling")),
  seasons: fig(() => import("anatomy-figures/seasons")),
  powerStation: fig(() => import("anatomy-figures/power-station")),
  afterburner: fig(() => import("anatomy-figures/afterburner")),
  reactor: fig(() => import("anatomy-figures/reactor")),
  foundry: fig(() => import("anatomy-figures/foundry")),
  glassFurnace: fig(() => import("anatomy-figures/glass-furnace")),
  forge: fig(() => import("anatomy-figures/forge")),
  plasmaCutter: fig(() => import("anatomy-figures/plasma-cutter")),
  tokamak: fig(() => import("anatomy-figures/tokamak")),
  computer: fig(() => import("anatomy-figures/computer")),
  boxModel: fig(() => import("anatomy-figures/box-model")),
  bTree: fig(() => import("anatomy-figures/b-tree")),
  gradientDescent: fig(() => import("anatomy-figures/gradient-descent")),
  publicKey: fig(() => import("anatomy-figures/public-key")),
  watch: fig(() => import("anatomy-figures/watch")),
  markSweep: fig(() => import("anatomy-figures/mark-sweep")),
  flexGrow: fig(() => import("anatomy-figures/flex-grow")),
  tcpHandshake: fig(() => import("anatomy-figures/tcp-handshake")),
  hashMap: fig(() => import("anatomy-figures/hash-map")),
  lruCache: fig(() => import("anatomy-figures/lru-cache")),
  debounce: fig(() => import("anatomy-figures/debounce")),
  easing: fig(() => import("anatomy-figures/easing")),
};

export const ALL_FIGURE_INFO: Record<FigureKey, FigureInfo> = {
  ...FIGURE_INFO,
  ...WATER_FIGURE_INFO,
} as Record<FigureKey, FigureInfo>;

export const getFigureInfo = (key: FigureKey): FigureInfo => ALL_FIGURE_INFO[key];
