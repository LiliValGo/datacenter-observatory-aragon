"use client";

import React, { useState } from "react";
import { ShapeGlyph } from "./conventions";

const FLOW = { dato: "#a78bfa", aire: "#6ee7a8" };

const CAMPUS_MODEL: Record<string, { label: string; readout: string }> = {
  "campus-naves": { label: "Las 7 naves", readout: "7 naves · 151.835 m²" },
  "campus-hall": { label: "Nave de datos", readout: "151.835 m² construidos" },
  "campus-control": { label: "Edificio de control", readout: "24/7/365" },
  "campus-parking": { label: "Red de aparcamiento", readout: "252 plazas" },
  "campus-interior": { label: "Interior de una nave", readout: "29,4 °C · 5 ciclos" },
  "campus-racks": { label: "Sala de datos (racks)", readout: "210 trabajadores" },
  "campus-perimetro": { label: "Perímetro de cada nave", readout: "27 grupos · 72,8 MWe" },
  "campus-gensets": { label: "Zona de generadores", readout: "27 grupos por nave" },
  "campus-fuel": { label: "Depósitos de combustible", readout: "18 m³ / 5 m³ por grupo" },
  "campus-chimney": { label: "Chimenea de expulsión", readout: "15 m × 0,6 m" },
  "campus-comun": { label: "Infraestructura común", readout: "142.540 m³" },
  "campus-substation": { label: "Subestaciones eléctricas", readout: "2 subestaciones" },
  "campus-pta": { label: "Planta de Tratamiento de Agua", readout: "PTA · 2 grupos tipo 3" },
  "campus-reservoir": { label: "Reservorios de agua bruta", readout: "2 · 142.540 m³" },
  "campus-ahu": { label: "Unidades de tratamiento de aire", readout: "AHU a ambos lados" },
};

/* ---------------- isometric kit (anatomy rules) ---------------- */

const A = 0.8660254, B = 0.5, SC = 3, K = 0.5523;
const P = (x: number, y: number, z = 0): [number, number] => [
  700 + (x - y) * A * SC,
  290 + (x + y) * B * SC - z * SC,
];
const f = (n: number) => n.toFixed(1);
const pts = (ps: [number, number][]) => ps.map((p) => `${f(p[0])},${f(p[1])}`).join(" ");

function Poly({ ps, cls, keyName }: { ps: [number, number][]; cls: string; keyName: string }) {
  return <polygon key={keyName} className={cls} points={pts(ps)} />;
}

function IsoBox({ x, y, z, w, d, h, lit, material }: { x: number; y: number; z: number; w: number; d: number; h: number; lit?: boolean; material?: string }) {
  const T = (a: number, b: number, c: number) => P(a, b, c);
  const top: [number, number][] = [T(x, y, z + h), T(x + w, y, z + h), T(x + w, y + d, z + h), T(x, y + d, z + h)];
  const front: [number, number][] = [T(x, y + d, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x, y + d, z)];
  const side: [number, number][] = [T(x + w, y, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x + w, y, z)];
  const cls = lit ? "wm-lit" : material ?? null;
  return (
    <>
      <Poly ps={side} cls={cls ? (material ? `${material}-side` : cls) : "wm-side"} keyName="s" />
      <Poly ps={front} cls={cls ?? "wm-front"} keyName="f" />
      <Poly ps={top} cls={cls ? (material ? `${material}-top` : cls) : "wm-top"} keyName="t" />
      <Poly ps={top} cls="wm-edge" keyName="te" />
      <Poly ps={front} cls="wm-edge" keyName="fe" />
      <Poly ps={side} cls="wm-edge" keyName="se" />
    </>
  );
}

function IsoCyl({ x, y, z, r, h, lit }: { x: number; y: number; z: number; r: number; h: number; lit?: boolean }) {
  const [X, Yt] = P(x, y, z + h);
  const rx = 1.2247 * r * SC, ry = 0.7071 * r * SC;
  const Yb = Yt + h * SC;
  const body =
    `M ${f(X - rx)} ${f(Yt)} C ${f(X - rx)} ${f(Yt + ry * K)} ${f(X - rx * K)} ${f(Yt + ry)} ${f(X)} ${f(Yt + ry)} ` +
    `C ${f(X + rx * K)} ${f(Yt + ry)} ${f(X + rx)} ${f(Yt + ry * K)} ${f(X + rx)} ${f(Yt)} ` +
    `L ${f(X + rx)} ${f(Yb)} C ${f(X + rx)} ${f(Yb + ry * K)} ${f(X + rx * K)} ${f(Yb + ry)} ${f(X)} ${f(Yb + ry)} ` +
    `C ${f(X - rx * K)} ${f(Yb + ry)} ${f(X - rx)} ${f(Yb + ry * K)} ${f(X - rx)} ${f(Yb)} Z`;
  return (
    <>
      <path className={lit ? "wm-lit" : "wm-front"} d={body} />
      <ellipse className={lit ? "wm-lit" : "wm-top"} cx={X} cy={Yt} rx={rx} ry={ry} />
      <ellipse className="wm-edge" cx={X} cy={Yt} rx={rx} ry={ry} />
      <path className="wm-edge" d={body} />
    </>
  );
}

function IsoPlane({ x, y, z, w, d, cls }: { x: number; y: number; z: number; w: number; d: number; cls: string }) {
  return <Poly ps={[P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)]} cls={cls} keyName="wp" />;
}

function IsoFlow({ a, b, r, color, speed = 1.5, air }: { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number; air?: boolean }) {
  const p0 = P(...a), p1 = P(...b);
  const d = `M ${f(p0[0])} ${f(p0[1])} L ${f(p1[0])} ${f(p1[1])}`;
  const wdt = Math.max(2.5, 2 * r * SC * 0.7);
  return (
    <>
      <path className="wm-pipe" d={d} strokeWidth={wdt} />
      <path className="wm-pipe-hi" d={d} strokeWidth={Math.max(1, wdt * 0.2)} />
      <path
        className={`cp-flow ${air ? "aire" : ""}`}
        d={d}
        stroke={color}
        strokeWidth={Math.max(2, wdt * 0.5)}
        style={{ animationDuration: `${speed}s` }}
      />
    </>
  );
}

function IsoCap({ x, y, z, r }: { x: number; y: number; z: number; r: number }) {
  const [X, Y] = P(x, y, z);
  const rx = 1.2247 * r * SC, ry = 0.7071 * r * SC;
  return (
    <>
      <ellipse className="cp-cap" cx={X} cy={Y} rx={rx} ry={ry} />
      <ellipse className="cp-cap-inner" cx={X} cy={Y} rx={rx * 0.72} ry={ry * 0.72} />
    </>
  );
}

function GableRoof({ x, y, z, w, d, rise }: { x: number; y: number; z: number; w: number; d: number; rise: number }) {
  const l: [number, number][] = [P(x, y, z), P(x + w, y, z), P(x + w, y + d / 2, z + rise), P(x, y + d / 2, z + rise)];
  const r: [number, number][] = [P(x, y + d / 2, z + rise), P(x + w, y + d / 2, z + rise), P(x + w, y + d, z), P(x, y + d, z)];
  return (
    <>
      <Poly ps={l} cls="wm-top" keyName="gl" />
      <Poly ps={r} cls="wm-side" keyName="gr" />
      <Poly ps={l} cls="wm-edge" keyName="gle" />
      <Poly ps={r} cls="wm-edge" keyName="gre" />
      <path className="cp-gable" d={pts([P(x, y + d / 2, z + rise), P(x + w, y + d / 2, z + rise)])} />
      {[0, 1, 2, 3, 4].map((i) => {
        const xx = x + (w * i) / 4;
        return <path key={i} className="wm-detail" d={pts([P(xx, y, z), P(xx, y + d / 2, z + rise), P(xx, y + d, z)])} />;
      })}
    </>
  );
}

function SolarRoof({ x, y, z, w, d }: { x: number; y: number; z: number; w: number; d: number }) {
  const out: React.ReactNode[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      const px = x + 1 + (c * (w - 2)) / 5, py = y + 1 + (r * (d - 2)) / 3;
      const pw = (w - 2) / 5 - 0.6, pd = (d - 2) / 3 - 0.6;
      out.push(<Poly key={`${r}${c}`} ps={[P(px, py, z), P(px + pw, py, z), P(px + pw, py + pd, z), P(px, py + pd, z)]} cls="cp-solar" keyName="p" />);
    }
  }
  return out;
}

function Fence({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i <= Math.round(w / 4); i++) out.push(<path key={`v${i}`} className="wm-detail" d={pts([P(x + i * 4, y, z), P(x + i * 4, y, z + h)])} />);
  for (let i = 0; i <= Math.round(d / 4); i++) out.push(<path key={`h${i}`} className="wm-detail" d={pts([P(x + w, y + i * 4, z), P(x + w, y + i * 4, z + h)])} />);
  out.push(<path key="t" className="wm-edge" d={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h)])} />);
  return out;
}

function Pylon({ x, y, z, h }: { x: number; y: number; z: number; h: number }) {
  const out: React.ReactNode[] = [<IsoBox key="b" x={x} y={y} z={z} w={5} d={5} h={1.5} />];
  for (const [dx, dy] of [[0, 0], [5, 0], [0, 5], [5, 5]]) {
    out.push(<path key={`l${dx}${dy}`} className="wm-edge" d={pts([P(x + dx, y + dy, z + 1.5), P(x + 2.5 + dx * 0.1, y + 2.5 + dy * 0.1, z + h)])} />);
  }
  for (const hh of [h * 0.55, h * 0.78, h]) {
    out.push(<path key={`c${hh}`} className="wm-detail" d={pts([P(x - 4, y + 2.5, z + hh), P(x + 9, y + 2.5, z + hh)])} />);
    for (const dx of [-3, 3, 8]) out.push(<path key={`i${hh}${dx}`} className="wm-detail" d={pts([P(x + dx, y + 2.5, z + hh), P(x + dx, y + 2.5, z + hh - 3)])} />);
  }
  return out;
}

function Transformer({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <>
      <IsoBox x={x} y={y} z={z} w={9} d={7} h={8} />
      {[0, 1, 2].map((n) => <IsoCyl key={n} x={x + 2 + n * 2.5} y={y + 3.5} z={z + 8} r={0.9} h={4} />)}
      {[1, 2, 3].map((n) => <path key={`f${n}`} className="wm-detail" d={pts([P(x + 1, y + 7, z + (8 * n) / 4), P(x + 8, y + 7, z + (8 * n) / 4)])} />)}
      <IsoCap x={x + 4.5} y={y + 3.5} z={z + 13} r={2.6} />
    </>
  );
}

function Racks({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  const out: React.ReactNode[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const px = x + (c * w) / 4, py = y + (r * d) / 3;
      out.push(<IsoBox key={`${r}${c}`} x={px} y={py} z={z} w={w / 4 - 0.8} d={d / 3 - 0.8} h={h} lit={r === 1 && c === 2} />);
      for (let n = 1; n <= 4; n++) out.push(<path key={`s${r}${c}${n}`} className="cp-rack-slot" d={pts([P(px + 0.6, py + d / 3 - 0.9, z + (h * n) / 5), P(px + w / 4 - 1.4, py + d / 3 - 0.9, z + (h * n) / 5)])} />);
    }
  }
  return out;
}

/* ---------------- object kinds ---------------- */

type Kind =
  | "hall" | "section" | "gensets" | "fuel" | "chimney" | "control" | "parking" | "substation"
  | "pylon" | "pta" | "reservoir" | "racks" | "ahu" | "road" | "fence";

interface Obj { id: string; stage: "C1" | "C2" | "C3" | "C4"; kind: Kind; at: [number, number, number]; s: [number, number, number]; count?: number }

function renderObj(o: Obj): React.ReactNode {
  const [x, y, z] = o.at;
  const [w, d, h] = o.s;
  switch (o.kind) {
    case "road": return <IsoPlane x={x} y={y} z={z} w={w} d={d} cls="cp-road" />;
    case "hall":
      return (
        <g className="cp-hall-glow">
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          <GableRoof x={x} y={y} z={z + h} w={w} d={d} rise={6} />
          <IsoBox x={x + w * 0.34} y={y + d / 2 - 2} z={z + h + 6} w={5} d={4} h={3} />
          {[0, 1, 2, 3].map((n) => <IsoBox key={`f${n}`} x={x + 3 + n * (w - 8) / 3} y={y + d + 0.5} z={z} w={2.6} d={2} h={2.6} />)}
          {[0, 1, 2, 3].map((n) => <IsoBox key={`k${n}`} x={x + 3 + n * (w - 8) / 3} y={y - 2} z={z} w={2.6} d={2} h={2.6} />)}
          {[0, 1, 2].map((n) => {
            const [cx, cy] = P(x + 6 + n * (w - 12) / 2, y + d * 0.3, z + h + 3);
            return <circle key={`e${n}`} className="cp-ember" cx={cx} cy={cy} r={1.3} />;
          })}
        </g>
      );
    case "section":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          <GableRoof x={x} y={y} z={z + h} w={w} d={d} rise={6} />
          <IsoBox x={x + 1} y={y + 1} z={z + 2} w={w / 5} d={d - 2} h={h - 2} />
          <IsoBox x={x + w - w / 5 - 1} y={y + 1} z={z + 2} w={w / 5} d={d - 2} h={h - 2} />
          {Racks({ x: x + w / 5 + 2, y: y + 2, z: z + 2, w: w - 2 * (w / 5) - 4, d: d - 4, h: h - 4 })}
          {Fence({ x: x, y: y + d, z: z + 2, w, d: 0, h: 4 })}
        </>
      );
    case "gensets": {
      const out: React.ReactNode[] = [];
      for (let i = 0; i < (o.count ?? 8); i++) {
        const cx = x + (i % 4) * (w / 4), cy = y + Math.floor(i / 4) * (d / 2);
        out.push(
          <React.Fragment key={i}>
            <IsoBox x={cx} y={cy} z={z} w={w / 4 - 1} d={d / 2 - 1} h={h} material="cp-gen" />
            <path className="wm-detail" d={pts([P(cx + 2, cy + 2, z + h), P(cx + 2, cy + 2, z + h + 4)])} />
          </React.Fragment>,
        );
      }
      out.push(<g key="f">{Fence({ x: x - 2, y: y - 2, z, w: w + 4, d: d + 4, h: 4 })}</g>);
      return out;
    }
    case "fuel":
      return (
        <>
          <IsoFlow a={[x, y, z]} b={[x + w, y, z]} r={d} color={FLOW.aire} speed={4} air />
          <IsoCap x={x + w / 2} y={y} z={z + d * 2} r={d * 0.8} />
        </>
      );
    case "chimney":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} />
          <IsoCap x={x} y={y} z={z + d} r={w * 0.8} />
        </>
      );
    case "control":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[1, 2, 3].map((n) => <path key={n} className="cp-window" d={pts([P(x + 1, y + d, z + (h * n) / 4), P(x + w - 1, y + d, z + (h * n) / 4)])} />)}
          <IsoCap x={x + w / 2} y={y + d / 2} z={z + h + 1} r={2.4} />
        </>
      );
    case "parking": {
      const out: React.ReactNode[] = [<IsoPlane key="p" x={x} y={y} z={z} w={w} d={d} cls="cp-parking" />];
      for (let i = 0; i <= 10; i++) out.push(<path key={`v${i}`} className="cp-bay" d={pts([P(x + (w * i) / 10, y, z + 0.2), P(x + (w * i) / 10, y + d, z + 0.2)])} />);
      for (let i = 0; i <= 3; i++) out.push(<path key={`h${i}`} className="cp-bay" d={pts([P(x, y + (d * i) / 3, z + 0.2), P(x + w, y + (d * i) / 3, z + 0.2)])} />);
      return out;
    }
    case "substation":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          {Transformer({ x: x + 4, y: y + 4, z: z + 2 })}
          {Transformer({ x: x + 18, y: y + 4, z: z + 2 })}
          <IsoBox x={x + w - 10} y={y + d - 9} z={z + 2} w={8} d={7} h={6} />
          <IsoCap x={x + w / 2} y={y + d / 2} z={z + 16} r={4} />
          {Fence({ x, y, z: z + 2, w, d, h: 6 })}
        </>
      );
    case "pylon": return <Pylon x={x} y={y} z={z} h={h} />;
    case "pta":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[0, 1, 2].map((n) => <IsoCyl key={n} x={x + 4 + n * 7} y={y + d / 2} z={z + h} r={2.6} h={7} />)}
          {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 2, y + d, z + (h * n) / 4), P(x + w - 2, y + d, z + (h * n) / 4)])} />)}
          <IsoCap x={x + w / 2} y={y + d / 2} z={z + h + 8} r={3.2} />
        </>
      );
    case "reservoir":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={3} />
          <IsoPlane x={x + 1} y={y + 1} z={z + 3} w={w - 2} d={d - 2} cls="cp-static-water" />
          <IsoBox x={x} y={y - 2} z={z} w={w} d={2} h={4} />
          <IsoBox x={x} y={y + d} z={z} w={w} d={2} h={4} />
          {SolarRoof({ x, y, z: z + 4, w, d })}
        </>
      );
    case "racks":
      return (
        <g className="cp-pulse">
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          {Racks({ x: x + 1, y: y + 1, z: z + 2, w: w - 2, d: d - 2, h: h })}
        </g>
      );
    case "ahu":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[1, 2, 3, 4].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + d, z + (h * n) / 5), P(x + w - 1, y + d, z + (h * n) / 5)])} />)}
          <IsoCap x={x + w / 2} y={y + d / 2} z={z + h + 1} r={w * 0.3} />
        </>
      );
    case "fence": return <Fence x={x} y={y} z={z} w={w} d={d} h={h} />;
  }
}

/* ---------------- the campus machine ---------------- */

const OBJECTS: Obj[] = [
  { id: "campus-naves", stage: "C1", kind: "road", at: [-12, -12, -5.5], s: [300, 182, 0] },
  { id: "campus-naves", stage: "C1", kind: "road", at: [10, 52, -5], s: [270, 5, 0] },
  { id: "campus-naves", stage: "C1", kind: "road", at: [10, 138, -5], s: [270, 5, 0] },

  { id: "campus-hall", stage: "C1", kind: "hall", at: [60, 58, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [100, 58, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [140, 58, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [60, 92, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [100, 92, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [140, 92, 0], s: [30, 22, 12] },
  { id: "campus-hall", stage: "C1", kind: "hall", at: [180, 92, 0], s: [18, 16, 9] },
  { id: "campus-control", stage: "C1", kind: "control", at: [104, 126, 0], s: [16, 12, 9] },
  { id: "campus-parking", stage: "C1", kind: "parking", at: [140, 126, 0], s: [56, 22, 0] },
  { id: "campus-naves", stage: "C1", kind: "fence", at: [55, 52, 0], s: [150, 70, 5] },

  { id: "campus-interior", stage: "C2", kind: "section", at: [12, 128, 0], s: [36, 26, 15] },
  { id: "campus-racks", stage: "C2", kind: "racks", at: [52, 132, 0], s: [18, 14, 9] },
  { id: "campus-ahu", stage: "C2", kind: "ahu", at: [74, 132, 0], s: [10, 8, 7] },
  { id: "campus-ahu", stage: "C2", kind: "ahu", at: [88, 132, 0], s: [10, 8, 7] },
  { id: "campus-interior", stage: "C2", kind: "control", at: [12, 158, 0], s: [12, 10, 7] },

  { id: "campus-fuel", stage: "C3", kind: "fuel", at: [204, 62, 6], s: [16, 3, 0] },
  { id: "campus-fuel", stage: "C3", kind: "fuel", at: [204, 82, 6], s: [16, 3, 0] },
  { id: "campus-fuel", stage: "C3", kind: "chimney", at: [204, 102, 0], s: [6, 12, 0] },
  { id: "campus-fuel", stage: "C3", kind: "chimney", at: [214, 102, 0], s: [6, 12, 0] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [228, 70, 0], s: [2, 20, 0] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [236, 70, 0], s: [2, 20, 0] },
  { id: "campus-perimetro", stage: "C3", kind: "fence", at: [198, 56, 0], s: [50, 62, 5] },

  { id: "campus-pylon", stage: "C4", kind: "pylon", at: [2, 62, 0], s: [0, 0, 26] },
  { id: "campus-pylon", stage: "C4", kind: "pylon", at: [2, 100, 0], s: [0, 0, 26] },
  { id: "campus-substation", stage: "C4", kind: "substation", at: [14, 58, 0], s: [34, 24, 0] },
  { id: "campus-substation", stage: "C4", kind: "substation", at: [14, 96, 0], s: [34, 24, 0] },
  { id: "campus-pta", stage: "C4", kind: "pta", at: [206, 126, 0], s: [26, 20, 10] },
  { id: "campus-reservoir", stage: "C4", kind: "reservoir", at: [236, 126, 0], s: [30, 18, 0] },
  { id: "campus-reservoir", stage: "C4", kind: "reservoir", at: [236, 148, 0], s: [30, 18, 0] },
  { id: "campus-ahu", stage: "C2", kind: "ahu", at: [30, 158, 0], s: [8, 6, 6] },
  { id: "campus-ahu", stage: "C2", kind: "ahu", at: [42, 158, 0], s: [8, 6, 6] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [244, 70, 0], s: [1.6, 17, 0] },
  { id: "campus-fuel", stage: "C3", kind: "chimney", at: [252, 70, 0], s: [1.6, 17, 0] },
  { id: "campus-comun", stage: "C4", kind: "control", at: [52, 120, 0], s: [8, 6, 6] },
  { id: "campus-comun", stage: "C4", kind: "ahu", at: [52, 58, 0], s: [8, 6, 6] },
  { id: "campus-comun", stage: "C4", kind: "control", at: [52, 96, 0], s: [8, 6, 6] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [90, 82, 0], s: [1.4, 15, 0] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [130, 82, 0], s: [1.4, 15, 0] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [90, 116, 0], s: [1.4, 15, 0] },
  { id: "campus-chimney", stage: "C3", kind: "chimney", at: [130, 116, 0], s: [1.4, 15, 0] },
  { id: "campus-fuel", stage: "C3", kind: "fuel", at: [84, 124, 5], s: [10, 2, 0] },
  { id: "campus-fuel", stage: "C3", kind: "fuel", at: [124, 124, 5], s: [10, 2, 0] },
];

interface FlowSpec { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number; air?: boolean }

const FLOWS: FlowSpec[] = [
  { a: [6, 64, 22], b: [14, 70, 12], r: 1.6, color: FLOW.dato },
  { a: [6, 102, 22], b: [14, 108, 12], r: 1.6, color: FLOW.dato },
  { a: [48, 70, 8], b: [60, 70, 8], r: 2.4, color: FLOW.dato },
  { a: [48, 108, 8], b: [60, 108, 8], r: 2.4, color: FLOW.dato },
  { a: [60, 70, 8], b: [200, 70, 8], r: 2.8, color: FLOW.dato },
  { a: [60, 104, 8], b: [200, 104, 8], r: 2.8, color: FLOW.dato },
  { a: [75, 80, 8], b: [75, 92, 8], r: 1.8, color: FLOW.dato, speed: 2 },
  { a: [115, 80, 8], b: [115, 92, 8], r: 1.8, color: FLOW.dato, speed: 2 },
  { a: [155, 80, 8], b: [155, 92, 8], r: 1.8, color: FLOW.dato, speed: 2 },
  { a: [30, 140, 6], b: [70, 140, 6], r: 2, color: FLOW.dato, speed: 2.2 },
  { a: [70, 140, 6], b: [100, 140, 6], r: 2, color: FLOW.dato, speed: 2.2 },
  { a: [30, 140, 4], b: [30, 60, 4], r: 1.6, color: FLOW.aire, air: true, speed: 2.6 },
  { a: [100, 140, 4], b: [100, 60, 4], r: 1.6, color: FLOW.aire, air: true, speed: 2.6 },
  { a: [180, 140, 4], b: [180, 60, 4], r: 1.6, color: FLOW.aire, air: true, speed: 2.6 },
  { a: [60, 86, 5], b: [200, 86, 5], r: 1.6, color: FLOW.aire, air: true, speed: 2.8 },
  { a: [60, 120, 5], b: [200, 120, 5], r: 1.6, color: FLOW.aire, air: true, speed: 2.8 },
];

const MAIN_FLOW: [number, number, number][] = [
  [6, 64, 22], [14, 70, 12], [48, 70, 8], [60, 70, 8], [115, 70, 8],
  [180, 70, 8], [200, 104, 8], [155, 104, 8], [75, 104, 8], [30, 140, 6],
];
const MAIN_PATH = MAIN_FLOW.map((p, i) => `${i === 0 ? "M" : "L"} ${f(P(...p)[0])} ${f(P(...p)[1])}`).join(" ");

export function CampusProcessFigure({ onSelect }: { onSelect?: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const activeId = hovered ?? pinned;
  const open = hovered !== null || pinned !== null;
  const readout = activeId ? CAMPUS_MODEL[activeId]?.readout ?? "151.835 m² construidos" : "151.835 m² construidos";

  const hover = (id: string) => setHovered(id);
  const leave = () => setHovered(null);
  const select = (id: string, stage: string) => {
    setPinned(id);
    setHovered(null);
    onSelect?.(stage);
  };

  return (
    <div className="wpf" onMouseLeave={leave}>
      <div className="wpf-caption">
        <span>Pasa el cursor sobre una pieza para ver su lectura · clic para ir a su sistema</span>
      </div>

      <div className="wm-stage">
        <div className="wm-corners" aria-hidden="true">
          <span className="wm-corner" data-corner="fig">Fig 01</span>
          <span className="wm-corner" data-corner="title">Campus CAR · 7 naves de datos</span>
          <span className="wm-corner" data-corner="hint">Pasa el cursor · dato en movimiento</span>
          <span className="wm-corner" data-corner="readout">{readout}</span>
        </div>

        <svg className="wm-svg" viewBox="120 120 1380 880" role="img" aria-label="Figura dinámica de la infraestructura de las 7 naves de datos">
          <IsoPlane x={-12} y={-12} z={-6} w={300} d={182} cls="wm-ground" />

          <g className="wm-pipes">
            {FLOWS.map((q, i) => <IsoFlow key={`q${i}`} {...q} />)}
          </g>

          {OBJECTS.map((o, i) => {
            const isActive = activeId === o.id;
            const children = renderObj(o);
            if (o.kind === "road") return <g className="cp-deco" key={`d${i}`}>{children}</g>;
            return (
              <g
                key={`${o.stage}-${o.kind}-${i}`}
                className={`wm-part ${isActive ? "active" : ""}`}
                onMouseEnter={() => hover(o.id)}
                onClick={() => select(o.id, o.stage)}
                role="button"
                tabIndex={0}
                aria-label={CAMPUS_MODEL[o.id]?.label ?? o.kind}
              >
                {children}
              </g>
            );
          })}

          <path className="cp-main-flow" d={MAIN_PATH} />
          {[0, 6.5, 13].map((begin, i) => (
            <g key={i} className="cp-packet-g">
              <polygon className="cp-packet" points="0,-5 5,0 0,5 -5,0" />
              <animateMotion dur="19.5s" begin={`${begin}s`} repeatCount="indefinite" path={MAIN_PATH} />
            </g>
          ))}
        </svg>

        {!open && (
          <div className="wm-hint">
            <ShapeGlyph shape="building" size={18} color="currentColor" />
            Pasa el cursor sobre cualquier pieza de la figura; clic para ir a su tarjeta
          </div>
        )}
      </div>
    </div>
  );
}
