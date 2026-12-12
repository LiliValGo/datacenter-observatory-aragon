"use client";

import React, { useState } from "react";
import type { FigureInfo } from "./figures";

export type WaterFigureKey =
  | "canalImperial" | "redMunicipalZaragoza" | "poligonoEmpresarium" | "captacionPluvial" | "separacionHidrocarburos"
  | "balsaRegulacion" | "reservoriosAguaBruta" | "entradasComplementarias"
  | "plantaTratamiento" | "clarificacion" | "tanqueIntermedio1" | "ultrafiltracion" | "tanqueIntermedio2"
  | "osmosisInversa" | "almacenamientoAguaTratada" | "respaldoElectrico"
  | "cabeceraAguaTratada" | "refrigeracionEvaporacionIndirecta" | "depositosServicio" | "panelesEvaporativos"
  | "ahusNaves" | "redDomestica" | "proteccionIncendios" | "redesSeparativas"
  | "aguasSanitarias" | "redSaneamiento" | "rechazoOsmosis" | "sobrellenadoReservorios" | "barrancoCasetas" | "rioEbro";

export const WATER_FIGURE_INFO: Record<WaterFigureKey, FigureInfo> = {
  canalImperial: { name: "Canal Imperial de Aragón", machine: "Canal abierto, compuerta y bombeo", meaning: "Lámina de agua continua entre muros, compuerta de derivación, escala graduada y centro de bombeo. Es la toma principal de agua bruta de la etapa 1.", shape: "wave" },
  redMunicipalZaragoza: { name: "Red municipal de Zaragoza", machine: "Tubería con llave de paso y contador", meaning: "Conducción de respaldo con llave de paso (válvula reguladora) y contador municipal. Corresponde a la conexión de reserva de la etapa 1.", shape: "pipe" },
  poligonoEmpresarium: { name: "Polígono Empresarium", machine: "Acometida, válvula y ramal de 4,6 km", meaning: "Acometida doméstica independiente con válvula reguladora de 4,3 l/s, contador municipal y ramal de 4,6 km.", shape: "pipe" },
  captacionPluvial: { name: "Captación pluvial", machine: "Cubiertas, bajantes y colector", meaning: "Cubiertas, bajantes, rejillas de recogida y cunetas que vierten a un colector de pluviales.", shape: "drop" },
  separacionHidrocarburos: { name: "Separación y retención de hidrocarburos", machine: "Decantador de siete compartimentos", meaning: "Siete compartimentos de 70 m³ con sensores, compuerta de paso y depósito de lodos.", shape: "tank" },
  balsaRegulacion: { name: "Balsa de regulación", machine: "Balsa, compuerta y centro de bombeo", meaning: "Balsa de 190.297 m³ con centro de bombeo, compuerta de derivación desde el canal y tubería de salida.", shape: "tank" },
  reservoriosAguaBruta: { name: "Reservorios de agua bruta", machine: "Dos depósitos cilíndricos", meaning: "Depósito A (71.475,5 m³) y Depósito B (71.065,1 m³) con colector común, rebose y paneles fotovoltaicos flotantes.", shape: "tank" },
  entradasComplementarias: { name: "Entradas complementarias", machine: "Tres conducciones con llaves de paso", meaning: "Tres tuberías con llave de paso —pluviales filtradas, purgas y reserva municipal— que convergen en el colector de los reservorios.", shape: "pipe" },
  plantaTratamiento: { name: "Planta de tratamiento de agua · PTA", machine: "Nave de proceso y batería de depósitos", meaning: "Nave de proceso con entrada desde los reservorios, batería de depósitos y dos grupos electrógenos con chimenea.", shape: "building" },
  clarificacion: { name: "Clarificación", machine: "Decantador y rascador de lodos", meaning: "Decantador con cámara de floculación, rascador de lodos y vertido a dos tanques de 523 m³.", shape: "tank" },
  tanqueIntermedio1: { name: "Tanque intermedio I", machine: "Dos depósitos de 523 m³", meaning: "Dos depósitos cilíndricos de 523 m³ con entrada desde el decantador y salida al bastidor de membranas.", shape: "tank" },
  ultrafiltracion: { name: "Ultrafiltración", machine: "Bastidor de membranas", meaning: "Bastidor con cartuchos de membrana, tubería de alimentación y línea de rechazo F1 hacia dos tanques de 755 m³.", shape: "gear" },
  tanqueIntermedio2: { name: "Tanque intermedio II", machine: "Dos depósitos de 755 m³ y bomba", meaning: "Dos depósitos de 755 m³ con entrada desde las membranas y bomba de alimentación a ósmosis inversa.", shape: "tank" },
  osmosisInversa: { name: "Ósmosis inversa", machine: "Tubos de presión y bomba de alta presión", meaning: "Tubos de presión con membranas, bomba de alta presión, línea de permeado a cinco depósitos de 2.311 m³ y línea de salmuera.", shape: "gear" },
  almacenamientoAguaTratada: { name: "Almacenamiento de agua tratada", machine: "Cinco depósitos de 2.311 m³", meaning: "Cinco depósitos cilíndricos de 2.311 m³ sobre colector de distribución hacia las naves y línea separada de salmuera.", shape: "tank" },
  respaldoElectrico: { name: "Respaldo eléctrico propio", machine: "Dos grupos electrógenos", meaning: "Dos grupos electrógenos con depósito de combustible de doble pared, tubería de alimentación y chimenea de 9,3 m.", shape: "bolt" },
  cabeceraAguaTratada: { name: "Cabecera de agua tratada", machine: "Colector con válvulas y caudalímetros", meaning: "Colector con cinco depósitos de 2.311 m³, válvulas de distribución y caudalímetros hacia las naves.", shape: "pipe" },
  refrigeracionEvaporacionIndirecta: { name: "Refrigeración por evaporación indirecta", machine: "Circuito de aire y panel evaporativo", meaning: "Circuito de aire con intercambiador, ventiladores, línea de agua con panel evaporativo y termómetro de 29,4 °C.", shape: "bolt" },
  depositosServicio: { name: "Depósitos de servicio · belly tanks", machine: "19 depósitos de agua tratada", meaning: "Depósitos cilíndricos de agua tratada de 677 y 381 m³ con colector de alimentación a las naves; no son los belly tanks de combustible de 18 m³.", shape: "tank" },
  panelesEvaporativos: { name: "Paneles evaporativos", machine: "Panel de relleno y recirculación", meaning: "Panel de relleno evaporativo con bomba de recirculación, depósito de purga y llave de paso de cinco ciclos.", shape: "drop" },
  ahusNaves: { name: "AHUs de las naves", machine: "Galería de unidades de aire", meaning: "Galería de unidades de tratamiento de aire con rejillas laterales, conductos, ventiladores de azotea y extractores verticales.", shape: "building" },
  redDomestica: { name: "Red doméstica", machine: "Red interior con llaves y contadores", meaning: "Red de tuberías interiores con llaves de paso, contadores municipales y puntos de consumo de aseos, limpieza y PCI.", shape: "pipe" },
  proteccionIncendios: { name: "Protección contra incendios · PCI", machine: "Dos depósitos de acero y rociadores", meaning: "Dos depósitos de acero de 250 m³ con estación de bombeo, red de rociadores y llave de paso de recarga.", shape: "shield" },
  redesSeparativas: { name: "Redes separativas en parcela", machine: "Tres colectores paralelos", meaning: "Tres colectores paralelos con llaves de paso, caudalímetros y arqueta de muestreo antes de la salida de parcela.", shape: "pipe" },
  aguasSanitarias: { name: "Aguas sanitarias", machine: "Colector de aseos y arqueta", meaning: "Colector de aseos y servicios con arqueta de registro, llave de paso y tubería de salida.", shape: "wave" },
  redSaneamiento: { name: "Red de saneamiento", machine: "Colector municipal y arqueta", meaning: "Colector municipal con arqueta de registro, llave de paso y conexión al alcantarillado de Empresarium.", shape: "wave" },
  rechazoOsmosis: { name: "Rechazo de ósmosis · salmuera", machine: "Dos depósitos de salmuera y PC1", meaning: "Dos depósitos de salmuera de 1.698 m³ con tubería de evacuación al punto de control PC1 y arqueta de muestreo.", shape: "wave" },
  sobrellenadoReservorios: { name: "Sobrellenado de reservorios", machine: "Rebose, tanque de tormentas y PC1", meaning: "Tubería de rebose con compuerta, tanque de tormentas y punto de control PC1 con caudalímetro.", shape: "wave" },
  barrancoCasetas: { name: "Barranco de Las Casetas", machine: "Cauce discontinuo y obra de entrega", meaning: "Cauce de flujo discontinuo con lecho de terrazas permeables, obra de entrega oblicua y arqueta de control PC1.", shape: "wave" },
  rioEbro: { name: "Río Ebro", machine: "Cauce ancho y desembocadura", meaning: "Cauce ancho de lámina continua con la desembocadura del barranco y la escala de masa de agua ES091MSPF454.", shape: "wave" },
};

export const WATER_FIGURE_KEYS = Object.keys(WATER_FIGURE_INFO) as WaterFigureKey[];

type Axis = "x" | "y" | "z";
type PartType = "box" | "cyl" | "pipe" | "wheel" | "water" | "cloud" | "drop" | "gauge" | "roof" | "panel" | "grille" | "ground";

interface Part {
  t: PartType;
  at: [number, number, number];
  s: [number, number, number];
  axis?: Axis;
  lit?: boolean;
  label?: string;
  value?: string;
  flat?: boolean;
  spokes?: boolean;
}

interface Scene {
  parts: Part[];
  readout: string;
}

const A = 0.8660254, B = 0.5, S = 1.9, CX = 450, CY = 330, K = 0.5523;
const f = (n: number) => n.toFixed(1);
const P = (x: number, y: number, z: number): [number, number] => [
  CX + (x - y) * A * S,
  CY + (x + y) * B * S - z * S,
];
const poly = (ps: [number, number][], cls: string, key?: string) => (
  <polygon key={key} className={cls} points={ps.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")} />
);

interface Opts {
  lit?: boolean;
  label?: string;
  value?: string;
  axis?: Axis;
  flat?: boolean;
  spokes?: boolean;
}

const box = (x: number, y: number, z: number, w: number, d: number, h: number, o: Opts = {}): Part =>
  ({ t: "box", at: [x, y, z], s: [w, d, h], ...o });
const cyl = (x: number, y: number, z: number, r: number, h: number, o: Opts = {}): Part =>
  ({ t: "cyl", at: [x, y, z], s: [r, h, 0], ...o });
const pipe = (axis: Axis, x: number, y: number, z: number, len: number, r: number, o: Opts = {}): Part =>
  ({ t: "pipe", at: [x, y, z], s: [len, r, 0], axis, ...o });
const wheel = (x: number, y: number, z: number, r: number, o: Opts = {}): Part =>
  ({ t: "wheel", at: [x, y, z], s: [r, 0, 0], spokes: o.spokes !== false, ...o });
const water = (x: number, y: number, z: number, w: number, d: number, o: Opts = {}): Part =>
  ({ t: "water", at: [x, y, z], s: [w, d, 0], flat: o.flat !== false, ...o });

function valveParts(x: number, y: number, z: number, len: number, r: number, value?: string): Part[] {
  const cx = x + len / 2;
  return [
    pipe("x", x, y, z, len, r),
    box(cx - 5, y - 5, z - r, 10, 10, r * 1.6),
    cyl(cx, y, z + r * 0.6, 1.6, 7),
    wheel(cx, y, z + r * 0.6 + 7, 7, { lit: true, label: "Llave de paso", value }),
  ];
}

function meterParts(x: number, y: number, z: number, r: number, value?: string): Part[] {
  return [
    cyl(x, y, z, r, 4),
    wheel(x, y, z + 4, r * 0.75, { spokes: true, lit: true, label: "Contador / caudalímetro", value }),
  ];
}

function gateParts(x: number, y: number, z: number, w: number, h: number, value?: string): Part[] {
  return [
    box(x, y, z, w, 2.5, h),
    wheel(x + w / 2, y + 1, z + h + 3, 6, { lit: true, label: "Compuerta de derivación", value }),
  ];
}

function tapParts(x: number, y: number, z: number, value?: string): Part[] {
  return [
    pipe("z", x, y, z, 9, 1.5),
    pipe("x", x, y, z + 9, 8, 1.4),
    wheel(x, y, z + 9, 4, { lit: true, label: "Punto de consumo", value }),
  ];
}

function gensetParts(x: number, y: number, z: number, value?: string): Part[] {
  return [
    box(x, y, z, 26, 14, 10, { label: "Grupo electrógeno", value }),
    cyl(x + 20, y + 4, z + 10, 3, 4),
    pipe("z", x + 5, y + 6, z + 10, 14, 1.3),
    wheel(x + 13, y + 6, z + 10, 5),
  ];
}

function pumpParts(x: number, y: number, z: number, value?: string): Part[] {
  return [
    box(x, y, z, 16, 12, 4),
    pipe("x", x - 4, y + 6, z + 8, 22, 4, { label: "Bomba / impulsión", value }),
    wheel(x + 18, y + 6, z + 8, 5, { lit: true }),
  ];
}

function membraneParts(x: number, y: number, z: number, w: number, value?: string): Part[] {
  const out: Part[] = [box(x, y, z, w, 14, 5)];
  for (let i = 0; i < 3; i++) {
    out.push(pipe("x", x, y + 3.5 + i * 3.5, z + 9, w, 1.7, { label: "Cartucho de membrana", value }));
  }
  out.push(wheel(x, y + 7, z + 12, 6, { lit: true, label: "Bastidor de membranas", value }));
  return out;
}

function manholeParts(x: number, y: number, z: number, value?: string): Part[] {
  return [
    cyl(x, y, z, 5, 3, { label: "Arqueta de registro / muestreo", value }),
    wheel(x, y, z + 3, 4, { spokes: false, lit: true }),
  ];
}

function sprinklerParts(x: number, y: number, z: number, len: number, value?: string): Part[] {
  const out: Part[] = [pipe("x", x, y, z, len, 1.6, { label: "Red de rociadores", value })];
  for (let i = 0; i < 4; i++) out.push(cyl(x + 6 + i * (len - 12) / 3, y, z - 3, 1.2, 2.5));
  return out;
}

function channelParts(x: number, y: number, len: number, w: number, h: number, value?: string): Part[] {
  return [
    box(x, y, 0, len, 3, h),
    box(x, y + w - 3, 0, len, 3, h),
    water(x + 3, y + 3, h * 0.62, len - 6, w - 6, { label: "Lámina de agua bruta", value }),
    box(x, y, 0, 2, w, 2),
    box(x + len - 2, y, 0, 2, w, 2),
  ];
}

function basinParts(x: number, y: number, w: number, d: number, h: number, value?: string): Part[] {
  return [
    box(x, y, 0, w, 4, h),
    box(x, y + d - 4, 0, w, 4, h),
    box(x, y, 0, 4, d, h),
    box(x + w - 4, y, 0, 4, d, h),
    water(x + 4, y + 4, h * 0.6, w - 8, d - 8, { label: "Lámina de agua regulada", value }),
  ];
}

function grillePart(x: number, y: number, z: number, w: number, h: number, o: Opts = {}): Part {
  return { t: "grille", at: [x, y, z], s: [w, 3, h], ...o };
}
function panelPart(x: number, y: number, z: number, w: number, h: number, o: Opts = {}): Part {
  return { t: "panel", at: [x, y, z], s: [w, 3, h], ...o };
}
function roofPart(x: number, y: number, z: number, w: number, d: number, o: Opts = {}): Part {
  return { t: "roof", at: [x, y, z], s: [w, d, 6], ...o };
}
function cloudPart(x: number, y: number, z: number, o: Opts = {}): Part {
  return { t: "cloud", at: [x, y, z], s: [22, 0, 0], ...o };
}
function dropPart(x: number, y: number, z: number, o: Opts = {}): Part {
  return { t: "drop", at: [x, y, z], s: [3, 0, 0], ...o };
}
function gaugePart(x: number, y: number, z: number, h: number, o: Opts = {}): Part {
  return { t: "gauge", at: [x, y, z], s: [3, h, 0], ...o };
}

function boxGeom(x: number, y: number, z: number, w: number, d: number, h: number) {
  return {
    top: [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)] as [number, number][],
    front: [P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)] as [number, number][],
    side: [P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)] as [number, number][],
  };
}

function cylinderGeom(cx: number, cy: number, z: number, r: number, h: number) {
  const [X, Yt] = P(cx, cy, z + h);
  const rx = 1.2247 * r * S, ry = 0.7071 * r * S;
  const Yb = Yt + h * S;
  const body =
    `M ${f(X - rx)} ${f(Yt)} C ${f(X - rx)} ${f(Yt + ry * K)} ${f(X - rx * K)} ${f(Yt + ry)} ${f(X)} ${f(Yt + ry)} ` +
    `C ${f(X + rx * K)} ${f(Yt + ry)} ${f(X + rx)} ${f(Yt + ry * K)} ${f(X + rx)} ${f(Yt)} ` +
    `L ${f(X + rx)} ${f(Yb)} C ${f(X + rx)} ${f(Yb + ry * K)} ${f(X + rx * K)} ${f(Yb + ry)} ${f(X)} ${f(Yb + ry)} ` +
    `C ${f(X - rx * K)} ${f(Yb + ry)} ${f(X - rx)} ${f(Yb + ry * K)} ${f(X - rx)} ${f(Yb)} Z`;
  return { X, Yt, rx, ry, body };
}

function geom(p: Part, i: number): React.ReactNode {
  const [x, y, z] = p.at;
  const [a, c, e] = p.s;
  const cls = p.lit ? "wf-lit" : "";
  switch (p.t) {
    case "box": {
      const g = boxGeom(x, y, z, a, c, e);
      return (
        <React.Fragment key={i}>
          {poly(g.side, p.lit ? "wf-lit" : "wf-side", "s")}
          {poly(g.front, p.lit ? "wf-lit" : "wf-front", "f")}
          {poly(g.top, p.lit ? "wf-lit" : "wf-top", "t")}
          {poly(g.top, "wf-edge", "te")}
          {poly(g.front, "wf-edge", "fe")}
          {poly(g.side, "wf-edge", "se")}
        </React.Fragment>
      );
    }
    case "cyl": {
      const g = cylinderGeom(x, y, z, a, c);
      return (
        <React.Fragment key={i}>
          <path className={p.lit ? "wf-lit" : "wf-front"} d={g.body} />
          <ellipse className={p.lit ? "wf-lit" : "wf-top"} cx={g.X} cy={g.Yt} rx={g.rx} ry={g.ry} />
          <ellipse className="wf-edge" cx={g.X} cy={g.Yt} rx={g.rx} ry={g.ry} />
          <path className="wf-edge" d={g.body} />
        </React.Fragment>
      );
    }
    case "pipe": {
      const end: [number, number, number] = p.axis === "x" ? [x + a, y, z] : p.axis === "y" ? [x, y + a, z] : [x, y, z + a];
      const p0 = P(x, y, z), p1 = P(...end);
      const wdt = Math.max(3, 2 * c * S * 0.8);
      const d = `M ${f(p0[0])} ${f(p0[1])} L ${f(p1[0])} ${f(p1[1])}`;
      return (
        <React.Fragment key={i}>
          <path className={p.lit ? "wf-pipe-lit" : "wf-pipe"} d={d} strokeWidth={wdt} />
          <path className="wf-pipe-hi" d={d} strokeWidth={Math.max(1, wdt * 0.2)} />
        </React.Fragment>
      );
    }
    case "wheel": {
      const [X, Y] = P(x, y, z);
      const rx = 1.2247 * a * S, ry = 0.7071 * a * S;
      return (
        <React.Fragment key={i}>
          <ellipse className={p.lit ? "wf-wheel-lit" : "wf-wheel"} cx={X} cy={Y} rx={rx} ry={ry} />
          {p.spokes && <path className={p.lit ? "wf-wheel-lit" : "wf-wheel"} d={`M ${f(X - rx)} ${f(Y)} L ${f(X + rx)} ${f(Y)} M ${f(X)} ${f(Y - ry)} L ${f(X)} ${f(Y + ry)}`} />}
        </React.Fragment>
      );
    }
    case "water": {
      const ptsTop: [number, number][] = [], ptsBot: [number, number][] = [];
      const steps = 10;
      for (let n = 0; n <= steps; n++) {
        const xx = x + (a * n) / steps;
        const wave = p.flat ? 0 : Math.sin(n * 0.9) * 4;
        ptsTop.push(P(xx, y + wave, z));
        ptsBot.push(P(xx, y + c + wave, z));
      }
      return <React.Fragment key={i}>{poly([...ptsTop, ...ptsBot.reverse()], p.lit ? "wf-water-lit" : "wf-water", "w")}</React.Fragment>;
    }
    case "cloud": {
      const [X, Y] = P(x, y, z);
      return (
        <React.Fragment key={i}>
          <circle className={p.lit ? "wf-lit" : "wf-cloud"} cx={X - 14} cy={Y} r={9} />
          <circle className={p.lit ? "wf-lit" : "wf-cloud"} cx={X} cy={Y - 8} r={13} />
          <circle className={p.lit ? "wf-lit" : "wf-cloud"} cx={X + 15} cy={Y} r={10} />
          <path className={p.lit ? "wf-lit" : "wf-cloud"} d={`M ${f(X - 23)} ${f(Y + 6)} L ${f(X + 24)} ${f(Y + 6)} L ${f(X + 18)} ${f(Y + 12)} L ${f(X - 17)} ${f(Y + 12)} Z`} />
        </React.Fragment>
      );
    }
    case "drop": {
      const [X, Y] = P(x, y, z);
      return <path key={i} className={p.lit ? "wf-lit" : "wf-water"} d={`M ${f(X)} ${f(Y - 8)} C ${f(X + 5)} ${f(Y - 1)} ${f(X + a)} ${f(Y + 2)} ${f(X + a)} ${f(Y + 5)} A ${f(a)} ${f(a)} 0 1 1 ${f(X - a)} ${f(Y + 5)} C ${f(X - a)} ${f(Y + 2)} ${f(X - 5)} ${f(Y - 1)} ${f(X)} ${f(Y - 8)} Z`} />;
    }
    case "gauge": {
      const [X, Y] = P(x, y, z);
      const out: React.ReactNode[] = [<path key="g" className={p.lit ? "wf-lit" : "wf-gauge"} d={`M ${f(X)} ${f(Y)} L ${f(X)} ${f(Y - c * S)}`} />];
      for (let n = 0; n < 7; n++) out.push(<path key={`t${n}`} className="wf-gauge" d={`M ${f(X)} ${f(Y - (c * S * n) / 7)} L ${f(X + 7)} ${f(Y - (c * S * n) / 7)}`} />);
      return <React.Fragment key={i}>{out}</React.Fragment>;
    }
    case "roof": {
      const g1 = [P(x, y, z), P(x + a, y, z), P(x + a, y + c, z + e), P(x, y + c, z + e)] as [number, number][];
      return <React.Fragment key={i}>{poly(g1, p.lit ? "wf-lit" : "wf-top", "r")}{poly(g1, "wf-edge", "re")}</React.Fragment>;
    }
    case "ground": {
      const g1 = [P(x, y, z), P(x + a, y, z), P(x + a, y + c, z), P(x, y + c, z)] as [number, number][];
      return <React.Fragment key={i}>{poly(g1, "wf-ground", "g")}{poly(g1, "wf-edge", "ge")}</React.Fragment>;
    }
    case "panel":
    case "grille": {
      const g = boxGeom(x, y, z, a, c, e);
      const out: React.ReactNode[] = [
        poly(g.front, p.lit ? "wf-lit" : "wf-front", "f"),
        poly(g.top, p.lit ? "wf-lit" : "wf-top", "t"),
        poly(g.front, "wf-edge", "fe"),
      ];
      const rows = p.t === "grille" ? 5 : 4;
      for (let n = 1; n < rows; n++) {
        const zz = z + (e * n) / rows;
        out.push(<path key={`h${n}`} className="wf-detail" d={`M ${f(P(x, y + c, zz)[0])} ${f(P(x, y + c, zz)[1])} L ${f(P(x + a, y + c, zz)[0])} ${f(P(x + a, y + c, zz)[1])}`} />);
      }
      if (p.t === "panel") {
        for (let n = 1; n < 5; n++) {
          const xx = x + (a * n) / 5;
          out.push(<path key={`v${n}`} className="wf-detail" d={`M ${f(P(xx, y + c, z)[0])} ${f(P(xx, y + c, z)[1])} L ${f(P(xx, y + c, z + e)[0])} ${f(P(xx, y + c, z + e)[1])}`} />);
        }
      }
      return <React.Fragment key={i}>{out}</React.Fragment>;
    }
  }
}

interface Ext { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number }

function partExtent(p: Part): Ext {
  const [x, y, z] = p.at, [a, c, e] = p.s;
  let E: Ext = { x0: x, y0: y, z0: z, x1: x, y1: y, z1: z };
  switch (p.t) {
    case "box": case "panel": case "grille": case "roof":
      E = { x0: x, y0: y, z0: z, x1: x + a, y1: y + c, z1: z + e }; break;
    case "cyl":
      E = { x0: x - a, y0: y - a, z0: z, x1: x + a, y1: y + a, z1: z + c }; break;
    case "pipe":
      E = p.axis === "x"
        ? { x0: x, y0: y - c, z0: z - c, x1: x + a, y1: y + c, z1: z + c }
        : p.axis === "y"
          ? { x0: x - c, y0: y, z0: z - c, x1: x + c, y1: y + a, z1: z + c }
          : { x0: x - c, y0: y - c, z0: z, x1: x + c, y1: y + c, z1: z + a };
      break;
    case "wheel": E = { x0: x - a, y0: y - a, z0: z, x1: x + a, y1: y + a, z1: z }; break;
    case "water": E = { x0: x, y0: y - 4, z0: z, x1: x + a, y1: y + c + 4, z1: z }; break;
    case "cloud": E = { x0: x - 24, y0: y - 20, z0: z - 12, x1: x + 24, y1: y + 20, z1: z + 12 }; break;
    case "drop": E = { x0: x - a, y0: y - 8, z0: z, x1: x + a, y1: y + 8, z1: z }; break;
    case "gauge": E = { x0: x, y0: y, z0: z, x1: x + 7, y1: y, z1: z + c }; break;
    case "ground": E = { x0: x, y0: y, z0: z, x1: x + a, y1: y + c, z1: z }; break;
  }
  return E;
}

function projectedBounds(parts: Part[]) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of parts) {
    const e = partExtent(p);
    for (const xx of [e.x0, e.x1]) for (const yy of [e.y0, e.y1]) for (const zz of [e.z0, e.z1]) {
      const [sx, sy] = P(xx, yy, zz);
      minX = Math.min(minX, sx); maxX = Math.max(maxX, sx);
      minY = Math.min(minY, sy); maxY = Math.max(maxY, sy);
    }
  }
  return { minX, minY, maxX, maxY };
}

function sceneGround(parts: Part[]): Part {
  const es = parts.map(partExtent);
  const x0 = Math.min(...es.map((e) => e.x0)) - 10;
  const y0 = Math.min(...es.map((e) => e.y0)) - 10;
  const x1 = Math.max(...es.map((e) => e.x1)) + 10;
  const y1 = Math.max(...es.map((e) => e.y1)) + 10;
  return { t: "ground", at: [x0, y0, -5], s: [x1 - x0, y1 - y0, 0] };
}

function sceneViewBox(parts: Part[]): string {
  const b = projectedBounds(parts);
  const pad = 34;
  return `${f(b.minX - pad)} ${f(b.minY - pad)} ${f(b.maxX - b.minX + 2 * pad)} ${f(b.maxY - b.minY + 2 * pad)}`;
}

const S1: Part[] = [
  ...channelParts(10, 46, 132, 26, 11, "204.697 m³/año"),
  ...gateParts(64, 56, 8, 10, 9, "23,6 l/s"),
  gaugePart(26, 72, 7, 14),
  ...pumpParts(108, 74, 0, "56 l/s de punta"),
  pipe("x", 122, 80, 6, 22, 2.2),
];
const S2: Part[] = [
  ...valveParts(14, 62, 12, 116, 3.4, "11,5 l/s"),
  ...meterParts(76, 62, 15, 4, "993,6 m³/día"),
  box(96, 54, 0, 26, 18, 9),
  pipe("y", 40, 62, 12, -22, 2.4),
];
const S3: Part[] = [
  pipe("x", 10, 62, 10, 128, 3.2, { label: "Ramal de 4,6 km", value: "4,6 km" }),
  ...valveParts(28, 62, 10, 26, 3.2, "4,3 l/s"),
  ...meterParts(74, 62, 13, 4.5, "5.310 / 5.311 m³/año"),
  ...tapParts(108, 62, 10, "Aseos · limpieza · PCI"),
  box(96, 48, 0, 34, 12, 7),
];
const S4: Part[] = [
  box(12, 48, 0, 60, 40, 14),
  roofPart(12, 48, 14, 60, 40),
  cloudPart(42, 66, 62, { lit: true, label: "Lluvia sobre cubiertas", value: "137.290 m³/año" }),
  dropPart(30, 70, 44),
  dropPart(52, 74, 42),
  pipe("z", 68, 52, 14, -14, 1.8, { label: "Bajante" }),
  grillePart(82, 52, 0, 40, 6),
  ...channelParts(82, 72, 52, 16, 5, "Pluviales al colector"),
  pipe("x", 122, 80, 3, 20, 2.4),
];
const S5: Part[] = [
  box(8, 52, 0, 132, 30, 9),
  ...Array.from({ length: 7 }, (_, i) => box(11 + i * 18.2, 52, 9, 16, 30, 6, { label: "Compartimento separador", value: "70 m³" })),
  ...gateParts(70, 64, 9, 10, 8, "Compuerta de paso"),
  cyl(48, 67, 15, 1.6, 3),
  cyl(96, 67, 15, 1.6, 3),
  box(120, 84, 0, 18, 14, 8, { lit: true, label: "Depósito de lodos", value: "7 × 70 m³" }),
  pipe("x", 138, 60, 4, 12, 2),
];
const S6: Part[] = [
  ...basinParts(10, 40, 84, 62, 12, "190.297 m³"),
  ...gateParts(28, 38, 8, 10, 9, "Derivación desde el canal"),
  ...pumpParts(96, 74, 0, "Caudal de un mes"),
  pipe("x", 94, 70, 6, 40, 2.8, { lit: true, label: "Tubería de salida", value: "190.297 m³" }),
  ...channelParts(10, 108, 84, 14, 6),
];
const S7: Part[] = [
  cyl(42, 60, 0, 20, 30, { label: "Depósito A", value: "71.475,5 m³" }),
  cyl(96, 60, 0, 19.9, 30, { label: "Depósito B", value: "71.065,1 m³" }),
  pipe("x", 30, 92, 5, 96, 2.6, { label: "Colector común", value: "142.540,6 m³" }),
  pipe("x", 122, 92, 5, 22, 2.2, { lit: true, label: "Rebose", value: "Rebose al colector" }),
  panelPart(28, 46, 31, 28, 7, { lit: true, label: "FV flotante", value: "5.750 kWp" }),
  panelPart(82, 46, 31, 28, 7),
];
const S8: Part[] = [
  ...valveParts(8, 52, 8, 46, 2.4, "Pluviales tras separadores"),
  ...valveParts(8, 70, 8, 46, 2.4, "Purgas del sistema"),
  ...valveParts(8, 88, 8, 46, 2.4, "Reserva municipal en contingencia"),
  box(58, 48, 0, 20, 48, 12, { label: "Colector de reservorios", value: "Entradas complementarias" }),
  pipe("x", 78, 70, 6, 52, 3, { lit: true }),
  cyl(122, 70, 0, 9, 16),
];
const S9: Part[] = [
  box(10, 44, 0, 76, 50, 22, { label: "Nave de proceso PTA", value: "PTA" }),
  pipe("x", 0, 68, 12, 14, 2.6, { label: "Entrada desde reservorios", value: "Agua bruta" }),
  ...Array.from({ length: 3 }, (_, i) => cyl(20 + i * 22, 56, 22, 6, 9)),
  ...gensetParts(94, 48, 0, "Grupo electrógeno"),
  ...gensetParts(94, 70, 0, "Grupo electrógeno"),
  pipe("z", 100, 78, 10, 24, 1.5, { lit: true, label: "Chimenea", value: "6,3 m en PTA" }),
];
const S10: Part[] = [
  cyl(44, 62, 0, 24, 18, { label: "Decantador / clarificador", value: "1.046 m³" }),
  wheel(44, 62, 18, 14, { lit: true, label: "Rascador de lodos", value: "2 × 523 m³" }),
  box(12, 44, 0, 24, 14, 12, { label: "Cámara de floculación" }),
  pipe("x", 68, 62, 8, 28, 2.4),
  cyl(104, 52, 0, 10, 14, { label: "Tanque de clarificación", value: "523 m³" }),
  cyl(104, 76, 0, 10, 14, { label: "Tanque de clarificación", value: "523 m³" }),
];
const S11: Part[] = [
  cyl(40, 58, 0, 13, 22, { label: "Tanque intermedio I", value: "523 m³" }),
  cyl(84, 58, 0, 13, 22, { label: "Tanque intermedio I", value: "523 m³" }),
  pipe("x", 4, 58, 12, 36, 2.4, { label: "Entrada desde el decantador" }),
  pipe("x", 97, 58, 12, 40, 2.4, { lit: true, label: "Salida a ultrafiltración", value: "1.046 m³" }),
  box(20, 84, 0, 84, 8, 6),
];
const S12: Part[] = [
  ...membraneParts(12, 52, 0, 74, "Filtración por membranas"),
  pipe("x", 0, 59, 9, 14, 2.4, { label: "Alimentación" }),
  pipe("x", 86, 59, 5, 30, 2.2, { lit: true, label: "Línea de rechazo F1", value: "1.510 m³" }),
  cyl(120, 48, 0, 9, 14, { label: "Tanque UF", value: "755 m³" }),
  cyl(120, 74, 0, 9, 14, { label: "Tanque UF", value: "755 m³" }),
];
const S13: Part[] = [
  cyl(40, 58, 0, 13, 22, { label: "Tanque intermedio II", value: "755 m³" }),
  cyl(84, 58, 0, 13, 22, { label: "Tanque intermedio II", value: "755 m³" }),
  pipe("x", 4, 58, 12, 36, 2.4, { label: "Entrada desde membranas UF" }),
  ...pumpParts(100, 54, 0, "Bomba a ósmosis inversa"),
  pipe("x", 118, 60, 8, 24, 2.2, { lit: true }),
];
const S14: Part[] = [
  ...membraneParts(10, 50, 0, 62, "Tubos de presión con membranas"),
  ...pumpParts(76, 50, 0, "Bomba de alta presión"),
  ...Array.from({ length: 5 }, (_, i) => cyl(98 + i * 8, 44, 0, 4.2, 12, { label: "Permeado", value: "2.311 m³" })),
  pipe("x", 72, 62, 8, 26, 2.2, { lit: true, label: "Línea de permeado", value: "11.555 m³" }),
  pipe("y", 36, 64, 5, 34, 2.2, { label: "Línea de salmuera", value: "Salmuera al barranco" }),
  cyl(20, 92, 0, 9, 12, { label: "Depósito de salmuera", value: "1.698 m³" }),
  cyl(40, 92, 0, 9, 12, { label: "Depósito de salmuera", value: "1.698 m³" }),
];
const S15: Part[] = [
  ...Array.from({ length: 5 }, (_, i) => cyl(20 + i * 20, 58, 0, 8.5, 20, { label: "Depósito de agua tratada", value: "2.311 m³" })),
  pipe("x", 12, 86, 5, 112, 2.8, { label: "Colector de distribución", value: "11.555 m³" }),
  pipe("x", 124, 86, 5, 22, 2.2, { lit: true, label: "Hacia las naves", value: "Agua tratada" }),
  pipe("y", 60, 86, 3, 24, 1.8, { label: "Línea separada de salmuera" }),
];
const S16: Part[] = [
  ...gensetParts(14, 52, 0, "Grupo electrógeno"),
  ...gensetParts(14, 76, 0, "Grupo electrógeno"),
  box(58, 52, 0, 30, 16, 12, { label: "Depósito de doble pared", value: "HVO / gasóleo" }),
  pipe("x", 44, 60, 6, 16, 1.8, { label: "Tubería de alimentación" }),
  pipe("z", 20, 58, 10, 30, 1.6, { lit: true, label: "Chimenea de evacuación", value: "9,3 m" }),
  box(96, 52, 0, 28, 22, 10),
];
const S17: Part[] = [
  ...Array.from({ length: 5 }, (_, i) => cyl(16 + i * 18, 52, 0, 7.5, 16, { label: "Depósito de cabecera", value: "2.311 m³" })),
  pipe("x", 8, 80, 5, 96, 3, { label: "Colector de agua tratada", value: "11.555 m³" }),
  ...valveParts(104, 80, 5, 22, 3, "Válvula de distribución"),
  ...meterParts(132, 80, 8, 4, "Caudalímetros"),
  pipe("x", 126, 80, 5, 20, 2.4, { lit: true, label: "Hacia refrigeración" }),
];
const S18: Part[] = [
  box(10, 46, 0, 66, 46, 22, { label: "Circuito de aire / intercambiador", value: "29,4 °C" }),
  grillePart(10, 46, 4, 66, 14),
  wheel(30, 68, 22, 9, { lit: true, label: "Ventiladores" }),
  wheel(56, 68, 22, 9),
  panelPart(82, 54, 0, 40, 20, { label: "Panel evaporativo", value: "5 ciclos" }),
  ...pumpParts(82, 82, 0, "Bomba de recirculación"),
  pipe("x", 76, 64, 8, 12, 2.2, { label: "Línea de agua" }),
  gaugePart(128, 62, 0, 22, { lit: true, label: "Termómetro", value: "29,4 °C" }),
];
const S19: Part[] = [
  ...Array.from({ length: 10 }, (_, i) => cyl(12 + i * 12.6, 56, 0, 5.2, 15 + (i % 3) * 3, { label: "Depósito de servicio", value: "677 / 381 m³" })),
  ...Array.from({ length: 9 }, (_, i) => cyl(18 + i * 12.6, 82, 0, 4.2, 11)),
  pipe("x", 8, 96, 4, 132, 2.8, { label: "Colector de alimentación a naves", value: "19 tanques · 13.229 m³" }),
  box(120, 46, 0, 24, 30, 14),
  pipe("x", 136, 62, 6, 12, 2.2, { lit: true }),
];
const S20: Part[] = [
  panelPart(16, 52, 0, 58, 24, { label: "Panel de relleno evaporativo", value: "5 ciclos" }),
  box(16, 52, 0, 58, 14, 6),
  ...pumpParts(78, 52, 0, "Bomba de recirculación"),
  cyl(112, 54, 0, 9, 14, { label: "Depósito de purga", value: "47.925 m³/año" }),
  ...valveParts(84, 78, 5, 26, 2.4, "Llave de paso de cinco ciclos"),
  pipe("x", 10, 78, 5, 74, 2.2, { lit: true, label: "Recirculación en ciclo", value: "5 ciclos" }),
];
const S21: Part[] = [
  ...Array.from({ length: 4 }, (_, i) => box(10 + i * 30, 50, 0, 26, 24, 16, { label: "Unidad de tratamiento de aire", value: "AHU" })),
  ...Array.from({ length: 4 }, (_, i) => grillePart(10 + i * 30, 50, 3, 26, 10)),
  pipe("x", 8, 62, 18, 126, 2.4, { label: "Conductos", value: "Aspiración por rejillas laterales" }),
  ...Array.from({ length: 3 }, (_, i) => wheel(26 + i * 40, 62, 16, 7, { lit: i === 1, label: "Ventilador de azotea" })),
  ...Array.from({ length: 3 }, (_, i) => pipe("z", 40 + i * 40, 74, 16, 18, 1.6, { label: "Extractor vertical" })),
];
const S22: Part[] = [
  pipe("x", 8, 60, 10, 128, 3, { label: "Red interior doméstica", value: "5.310 m³/año" }),
  pipe("y", 34, 32, 10, 28, 2.2),
  pipe("y", 82, 60, 10, 34, 2.2),
  ...valveParts(40, 60, 10, 24, 3, "Llave de paso"),
  ...meterParts(96, 60, 13, 4, "Contadores municipales"),
  ...tapParts(34, 34, 10, "Aseos"),
  ...tapParts(82, 92, 10, "Limpieza · servicios"),
  box(112, 44, 0, 24, 20, 10),
];
const S23: Part[] = [
  cyl(26, 56, 0, 13, 20, { label: "Depósito de acero PCI", value: "250 m³" }),
  cyl(62, 56, 0, 13, 20, { label: "Depósito de acero PCI", value: "250 m³" }),
  ...pumpParts(84, 56, 0, "Estación de bombeo"),
  ...sprinklerParts(14, 90, 12, 116, "Red de rociadores"),
  ...valveParts(96, 56, 8, 24, 2.4, "Llave de paso de recarga"),
  pipe("x", 8, 56, 6, 18, 2.2, { lit: true, label: "Recarga anual", value: "333 m³ en 24 h" }),
];
const S24: Part[] = [
  ...[0, 1, 2].flatMap((i) => [
    pipe("x", 8, 44 + i * 26, 8, 110, 2.8, { label: ["Sanitarias", "Rechazo de tratamiento", "Pluviales"][i] }),
    ...valveParts(40, 44 + i * 26, 8, 22, 2.8, "Llave de paso"),
    ...meterParts(82, 44 + i * 26, 11, 3.6, "Caudalímetro"),
  ]),
  ...manholeParts(124, 70, 0, "Arqueta de muestreo"),
  box(118, 44, 0, 20, 52, 8),
];
const S25: Part[] = [
  box(10, 50, 0, 40, 30, 12, { label: "Aseos y servicios", value: "5.310 m³/año" }),
  pipe("x", 50, 64, 6, 76, 3, { label: "Colector de aguas sanitarias", value: "14,55 m³/día" }),
  ...manholeParts(74, 64, 0, "Arqueta de registro"),
  ...valveParts(96, 64, 6, 22, 3, "Llave de paso"),
  pipe("x", 126, 64, 6, 20, 2.6, { lit: true, label: "Tubería de salida", value: "RD 162/2002" }),
];
const S26: Part[] = [
  pipe("x", 8, 62, 8, 132, 4.2, { label: "Colector municipal", value: "Polígono Empresarium" }),
  ...manholeParts(46, 62, 0, "Arqueta de registro"),
  ...valveParts(76, 62, 8, 24, 4.2, "Llave de paso"),
  box(112, 46, 0, 28, 32, 12, { label: "Conexión al alcantarillado" }),
  pipe("y", 126, 62, 8, 26, 2.4, { lit: true }),
];
const S27: Part[] = [
  cyl(26, 54, 0, 13, 20, { label: "Depósito de salmuera", value: "1.698 m³" }),
  cyl(64, 54, 0, 13, 20, { label: "Depósito de salmuera", value: "1.698 m³" }),
  pipe("x", 78, 64, 8, 50, 2.8, { label: "Evacuación al PC1", value: "4.717,3 µS/cm" }),
  ...manholeParts(104, 64, 0, "Arqueta de muestreo"),
  box(120, 48, 0, 22, 26, 10, { lit: true, label: "Punto de control PC1" }),
];
const S28: Part[] = [
  cyl(20, 54, 0, 14, 22, { label: "Reservorio con rebose", value: "142.540,6 m³" }),
  pipe("x", 34, 64, 14, 60, 2.8, { label: "Tubería de rebose", value: "Sobrellenado" }),
  ...gateParts(56, 64, 12, 10, 9, "Compuerta"),
  cyl(100, 54, 0, 11, 16, { label: "Tanque de tormentas", value: "Tanque de tormentas" }),
  ...manholeParts(126, 64, 0, "PC1 con caudalímetro"),
  pipe("x", 111, 64, 6, 30, 2.2, { lit: true, label: "Descarga de excedentes" }),
];
const S29: Part[] = [
  water(6, 56, 1, 138, 22, { flat: false, label: "Cauce discontinuo", value: "Barranco de Las Casetas" }),
  box(10, 48, 0, 130, 6, 7, { label: "Terrazas permeables", value: "11–18 m al freático" }),
  box(10, 80, 0, 130, 6, 7),
  box(112, 56, 0, 26, 22, 9, { lit: true, label: "Obra de entrega oblicua" }),
  ...manholeParts(48, 66, 0, "Arqueta de control PC1"),
  ...channelParts(6, 40, 60, 10, 4),
];
const S30: Part[] = [
  water(4, 48, 1, 142, 46, { flat: false, label: "Lámina continua", value: "Río Ebro" }),
  box(4, 40, 0, 142, 6, 6),
  box(4, 96, 0, 142, 6, 6),
  ...channelParts(58, 96, 24, 16, 5, "Desembocadura del barranco"),
  gaugePart(126, 62, 0, 20, { lit: true, label: "Masa de agua", value: "ES091MSPF454" }),
  box(112, 48, 0, 22, 18, 9),
];

export const WATER_SCENES: Record<WaterFigureKey, Scene> = {
  canalImperial: { parts: S1, readout: "204.697 m³/año" },
  redMunicipalZaragoza: { parts: S2, readout: "11,5 l/s" },
  poligonoEmpresarium: { parts: S3, readout: "4,3 l/s" },
  captacionPluvial: { parts: S4, readout: "137.290 m³/año" },
  separacionHidrocarburos: { parts: S5, readout: "7 × 70 m³" },
  balsaRegulacion: { parts: S6, readout: "190.297 m³" },
  reservoriosAguaBruta: { parts: S7, readout: "142.540,6 m³" },
  entradasComplementarias: { parts: S8, readout: "3 entradas" },
  plantaTratamiento: { parts: S9, readout: "PTA" },
  clarificacion: { parts: S10, readout: "1.046 m³" },
  tanqueIntermedio1: { parts: S11, readout: "2 × 523 m³" },
  ultrafiltracion: { parts: S12, readout: "1.510 m³" },
  tanqueIntermedio2: { parts: S13, readout: "2 × 755 m³" },
  osmosisInversa: { parts: S14, readout: "11.555 m³" },
  almacenamientoAguaTratada: { parts: S15, readout: "5 × 2.311 m³" },
  respaldoElectrico: { parts: S16, readout: "2 grupos" },
  cabeceraAguaTratada: { parts: S17, readout: "11.555 m³" },
  refrigeracionEvaporacionIndirecta: { parts: S18, readout: "29,4 °C" },
  depositosServicio: { parts: S19, readout: "19 tanques · 13.229 m³" },
  panelesEvaporativos: { parts: S20, readout: "5 ciclos" },
  ahusNaves: { parts: S21, readout: "AHUs" },
  redDomestica: { parts: S22, readout: "5.310 m³/año" },
  proteccionIncendios: { parts: S23, readout: "2 × 250 m³" },
  redesSeparativas: { parts: S24, readout: "3 flujos" },
  aguasSanitarias: { parts: S25, readout: "5.310 m³/año" },
  redSaneamiento: { parts: S26, readout: "Empresarium" },
  rechazoOsmosis: { parts: S27, readout: "4.717,3 µS/cm" },
  sobrellenadoReservorios: { parts: S28, readout: "PC1" },
  barrancoCasetas: { parts: S29, readout: "Cauce receptor" },
  rioEbro: { parts: S30, readout: "ES091MSPF454" },
};

export function isWaterFigure(key: string): key is WaterFigureKey {
  return Object.prototype.hasOwnProperty.call(WATER_SCENES, key);
}

export function WaterFigure({
  figureKey,
  fig,
  title,
  readout,
  accent,
}: {
  figureKey: WaterFigureKey;
  fig: string;
  title: string;
  readout: string;
  accent: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const scene = WATER_SCENES[figureKey];
  const ground = React.useMemo(() => sceneGround(scene.parts), [scene]);
  const viewBox = React.useMemo(() => sceneViewBox([ground, ...scene.parts]), [ground, scene]);
  const part = active !== null ? scene.parts[active] : null;
  const text = part && (part.label || part.value)
    ? [part.label, part.value].filter(Boolean).join(" · ")
    : readout || scene.readout;

  return (
    <div className="wf-card" style={{ "--wf-accent": accent } as React.CSSProperties}>
      <div className="wf-corners" aria-hidden="true">
        <span className="wf-corner" data-corner="fig">{fig}</span>
        <span className="wf-corner" data-corner="title">{title}</span>
        <span className="wf-corner" data-corner="hint">Clic en las piezas · lectura viva</span>
        <span className="wf-corner" data-corner="readout">{text}</span>
      </div>
      <svg className="wf-svg" viewBox={viewBox} role="img" aria-label={`Figura del proceso ${title}`}>
        <g className="wf-ground-g">{geom(ground, -1)}</g>
        {scene.parts.map((p, i) => (
          <g
            key={i}
            className={`wf-part ${active === i ? "active" : ""}`}
            onClick={() => setActive(i === active ? null : i)}
          >
            {geom(p, i)}
          </g>
        ))}
      </svg>
    </div>
  );
}
