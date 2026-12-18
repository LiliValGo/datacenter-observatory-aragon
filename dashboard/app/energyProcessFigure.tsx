"use client";

import React, { useState } from "react";
import { FLAT } from "./data/content";
import { ShapeGlyph } from "./conventions";
import type { Subsection } from "./data/types";

const FLOW = {
  publica: "#3b9fe8",
  consumo: "#17a398",
  respaldo: "#e07b39",
  renovable: "#6ee7a8",
};

const nodeById = new Map<string, Subsection>();
for (const f of FLAT) nodeById.set(f.sub.id, f.sub);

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
  const body = lit ? "wm-lit" : material ?? null;
  return (
    <>
      <Poly ps={side} cls={body ? (material ? `${material}-side` : body) : "wm-side"} keyName="s" />
      <Poly ps={front} cls={body ?? "wm-front"} keyName="f" />
      <Poly ps={top} cls={body ? (material ? `${material}-top` : body) : "wm-top"} keyName="t" />
      <Poly ps={top} cls="wm-edge" keyName="te" />
      <Poly ps={front} cls="wm-edge" keyName="fe" />
      <Poly ps={side} cls="wm-edge" keyName="se" />
    </>
  );
}

function IsoCyl({ x, y, z, r, h, lit, level }: { x: number; y: number; z: number; r: number; h: number; lit?: boolean; level?: boolean }) {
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
      {level && <ellipse className="em-static-water" cx={X} cy={Yt + ry * 0.3} rx={rx * 0.86} ry={ry * 0.86} />}
    </>
  );
}

function IsoPlane({ x, y, z, w, d, cls }: { x: number; y: number; z: number; w: number; d: number; cls: string }) {
  return <Poly ps={[P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)]} cls={cls} keyName="wp" />;
}

function IsoLine({ a, b, r, color, speed = 1.5, dashed }: { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number; dashed?: boolean }) {
  const p0 = P(...a), p1 = P(...b);
  const d = `M ${f(p0[0])} ${f(p0[1])} L ${f(p1[0])} ${f(p1[1])}`;
  const wdt = Math.max(2.5, 2 * r * SC * 0.7);
  return (
    <>
      <path className="wm-pipe" d={d} strokeWidth={wdt} />
      <path className="wm-pipe-hi" d={d} strokeWidth={Math.max(1, wdt * 0.2)} />
      <path
        className={`em-flow ${dashed ? "renovable" : ""}`}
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
      <ellipse className="em-cap" cx={X} cy={Y} rx={rx} ry={ry} />
      <ellipse className="em-cap-inner" cx={X} cy={Y} rx={rx * 0.72} ry={ry * 0.72} />
    </>
  );
}

function EmVent({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  return (
    <>
      <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
      {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + d, z + (h * n) / 4), P(x + w - 1, y + d, z + (h * n) / 4)])} />)}
    </>
  );
}

function EmBoltEmblem({ x, y, z, r }: { x: number; y: number; z: number; r: number }) {
  const [X, Y] = P(x, y, z);
  const s = r * SC * 0.7;
  return (
    <polygon
      className="em-emblem"
      points={`${f(X - s * 0.4)},${f(Y - s)} ${f(X + s * 0.7)},${f(Y - s * 0.2)} ${f(X + s * 0.1)},${f(Y)} ${f(X + s * 0.5)},${f(Y + s)} ${f(X - s * 0.7)},${f(Y + s * 0.1)} ${f(X - s * 0.1)},${f(Y - s * 0.1)}`}
    />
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
      {[0, 1, 2, 3, 4].map((i) => {
        const xx = x + (w * i) / 4;
        return <path key={i} className="wm-detail" d={pts([P(xx, y, z), P(xx, y + d / 2, z + rise), P(xx, y + d, z)])} />;
      })}
    </>
  );
}

function Ladder({ x, y, z, h }: { x: number; y: number; z: number; h: number }) {
  const out: React.ReactNode[] = [
    <path key="a" className="wm-detail" d={pts([P(x, y, z), P(x, y, z + h)])} />,
    <path key="b" className="wm-detail" d={pts([P(x + 3, y, z), P(x + 3, y, z + h)])} />,
  ];
  for (let i = 0; i <= 6; i++) out.push(<path key={`r${i}`} className="wm-detail" d={pts([P(x, y, z + (h * i) / 6), P(x + 3, y, z + (h * i) / 6)])} />);
  return out;
}

function Pylon({ x, y, z, h }: { x: number; y: number; z: number; h: number }) {
  const legs: [number, number][] = [[0, 0], [5, 0], [0, 5], [5, 5]];
  const out: React.ReactNode[] = [<IsoBox key="b" x={x} y={y} z={z} w={5} d={5} h={1.5} />];
  for (const [dx, dy] of legs) {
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

function Fence({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i <= Math.round(w / 4); i++) out.push(<path key={`v${i}`} className="wm-detail" d={pts([P(x + i * 4, y, z), P(x + i * 4, y, z + h)])} />);
  for (let i = 0; i <= Math.round(d / 4); i++) out.push(<path key={`h${i}`} className="wm-detail" d={pts([P(x + w, y + i * 4, z), P(x + w, y + i * 4, z + h)])} />);
  out.push(<path key="t1" className="wm-edge" d={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h)])} />);
  return out;
}

function SolarArray({ x, y, z, w, d }: { x: number; y: number; z: number; w: number; d: number }) {
  const out: React.ReactNode[] = [];
  const cols = 6, rows = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px = x + 1 + (c * (w - 2)) / cols, py = y + 1 + (r * (d - 2)) / rows;
      const pw = (w - 2) / cols - 0.6, pd = (d - 2) / rows - 0.6;
      out.push(<Poly key={`${r}${c}`} ps={[P(px, py, z + 2), P(px + pw, py, z + 2), P(px + pw, py + pd, z + 2), P(px, py + pd, z + 2)]} cls="em-solar" keyName="p" />);
    }
  }
  return out;
}

/* ---------------- object kinds ---------------- */

type Kind =
  | "pylon" | "substation" | "section" | "hall" | "gensets" | "belly" | "tank" | "chimney" | "fuel"
  | "sai" | "solar" | "compromise" | "fence" | "ahu" | "road";

interface Obj { id?: string; stage: "E1" | "E2" | "E3" | "E4"; kind: Kind; at: [number, number, number]; s: [number, number, number]; count?: number }

function renderObj(o: Obj): React.ReactNode {
  const [x, y, z] = o.at;
  const [w, d, h] = o.s;
  switch (o.kind) {
    case "pylon": return <Pylon x={x} y={y} z={z} h={h} />;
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
    case "section":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + d, z + (h * n) / 4), P(x + w - 1, y + d, z + (h * n) / 4)])} />)}
        </>
      );
    case "hall":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          <IsoBox x={x + 1} y={y + 1} z={z + 2} w={w - 2} d={d - 2} h={h} />
          <GableRoof x={x} y={y} z={z + h + 2} w={w} d={d} rise={6} />
          {[0, 1, 2].map((n) => <IsoBox key={n} x={x + 2 + n * (w - 8) / 2} y={y + d + 1} z={z + 2} w={4} d={2} h={5} />)}
          <EmVent x={x + w / 2 - 3} y={y + d / 2 - 2} z={z + h + 7} w={6} d={4} h={3} />
        </>
      );
    case "gensets": {
      const out: React.ReactNode[] = [];
      for (let i = 0; i < (o.count ?? 8); i++) {
        const cx = x + (i % 4) * (w / 4), cy = y + Math.floor(i / 4) * (d / 2);
        out.push(
          <React.Fragment key={i}>
            <IsoBox x={cx} y={cy} z={z} w={w / 4 - 1} d={d / 2 - 1} h={h} material="em-gen" />
            <IsoPipeV a={cx + 2} b={cy + 2} z={z + h} h={5} />
          </React.Fragment>,
        );
      }
      out.push(<g key="fence">{Fence({ x: x - 2, y: y - 2, z, w: w + 4, d: d + 4, h: 4 })}</g>);
      return out;
    }
    case "belly":
      return (
        <>
          <IsoLine a={[x, y, z]} b={[x + w, y, z]} r={d} color={FLOW.respaldo} speed={3} />
          <IsoCap x={x + w / 2} y={y} z={z + d * 2} r={d * 0.8} />
        </>
      );
    case "tank":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} level />
          <Ladder x={x + w * 0.9} y={y + w * 0.5} z={z} h={d} />
          <IsoCap x={x} y={y} z={z + d + 1} r={w * 0.45} />
        </>
      );
    case "chimney":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} />
          <IsoCap x={x} y={y} z={z + d} r={w * 0.8} />
        </>
      );
    case "fuel":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} />
          <IsoCyl x={x} y={y} z={z + d} r={w * 0.75} h={1.5} />
          <IsoCap x={x} y={y} z={z + d + 2} r={w * 0.5} />
        </>
      );
    case "sai":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + d, z + (h * n) / 4), P(x + w - 1, y + d, z + (h * n) / 4)])} />)}
          {[1, 2].map((n) => <IsoCyl key={n} x={x + (w * n) / 3} y={y + d / 2} z={z + h} r={1.5} h={3} />)}
        </>
      );
    case "solar":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={3} />
          <IsoPlane x={x + 1} y={y + 1} z={z + 3} w={w - 2} d={d - 2} cls="em-static-water" />
          <IsoBox x={x} y={y - 2} z={z} w={w} d={2} h={4} />
          <IsoBox x={x} y={y + d} z={z} w={w} d={2} h={4} />
          {SolarArray({ x, y, z: z + 3, w, d })}
        </>
      );
    case "compromise":
      return (
        <g className="em-pulse">
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          <IsoBox x={x + 3} y={y + 3} z={z + 2} w={w - 6} d={d - 6} h={h} lit />
          <EmBoltEmblem x={x + w / 2} y={y + d / 2} z={z + h + 3} r={4} />
        </g>
      );
    case "fence": return <Fence x={x} y={y} z={z} w={w} d={d} h={h} />;
    case "ahu":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[1, 2, 3, 4].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + d, z + (h * n) / 5), P(x + w - 1, y + d, z + (h * n) / 5)])} />)}
          <IsoCap x={x + w / 2} y={y + d / 2} z={z + h + 1} r={w * 0.3} />
        </>
      );
    case "road": return <IsoPlane x={x} y={y} z={z} w={w} d={d} cls="em-road" />;
  }
}

function IsoPipeV({ a, b, z, h }: { a: number; b: number; z: number; h: number }) {
  return <path className="wm-detail" d={pts([P(a, b, z), P(a, b, z + h)])} />;
}

/* ---------------- the energy machine ---------------- */

const OBJECTS: Obj[] = [
  { stage: "E1", kind: "road", at: [-12, -12, -5.5], s: [300, 182, 0] },
  { stage: "E1", kind: "road", at: [10, 60, -5], s: [270, 5, 0] },
  { stage: "E1", kind: "road", at: [10, 140, -5], s: [270, 5, 0] },

  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "pylon", at: [2, 96, 0], s: [0, 0, 26] },
  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "pylon", at: [2, 126, 0], s: [0, 0, 26] },
  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "substation", at: [16, 88, 0], s: [34, 24, 0] },
  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "substation", at: [16, 120, 0], s: [34, 24, 0] },
  { id: "consumo-convenios-actores", stage: "E1", kind: "section", at: [54, 100, 0], s: [10, 8, 7] },
  { id: "consumo-convenios-actores", stage: "E1", kind: "section", at: [54, 124, 0], s: [10, 8, 7] },
  { id: "consumo-medicion-red", stage: "E1", kind: "sai", at: [70, 104, 0], s: [12, 10, 8] },

  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [88, 60, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [120, 60, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [88, 88, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [120, 88, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [88, 116, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [120, 116, 0], s: [26, 20, 12] },
  { id: "consumo-cifra-equivalencias", stage: "E2", kind: "hall", at: [152, 88, 0], s: [26, 20, 12] },
  { id: "consumo-medicion-red", stage: "E2", kind: "sai", at: [152, 116, 0], s: [14, 10, 8] },
  { id: "consumo-medicion-red", stage: "E2", kind: "ahu", at: [152, 60, 0], s: [14, 10, 8] },
  { stage: "E2", kind: "fence", at: [84, 56, 0], s: [98, 88, 5] },

  { id: "respaldo-generadores-tipos", stage: "E3", kind: "gensets", at: [16, 56, 0], s: [40, 26, 7], count: 8 },
  { id: "respaldo-generadores-tipos", stage: "E3", kind: "gensets", at: [16, 150, 0], s: [40, 26, 7], count: 8 },
  { id: "respaldo-generadores-tipos", stage: "E3", kind: "gensets", at: [186, 56, 0], s: [40, 26, 7], count: 8 },
  { id: "respaldo-generadores-tipos", stage: "E3", kind: "gensets", at: [186, 150, 0], s: [40, 26, 7], count: 8 },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "belly", at: [62, 56, 6], s: [16, 3, 0] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "tank", at: [62, 146, 0], s: [7, 14, 0] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "tank", at: [74, 146, 0], s: [7, 14, 0] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "chimney", at: [196, 100, 0], s: [2, 20, 0] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "chimney", at: [204, 100, 0], s: [2, 20, 0] },
  { id: "respaldo-combustible-sai", stage: "E3", kind: "fuel", at: [236, 92, 0], s: [8, 14, 0] },
  { id: "respaldo-mantenimiento-horas", stage: "E3", kind: "section", at: [236, 116, 0], s: [12, 10, 7] },
  { id: "respaldo-autorizacion-capca", stage: "E3", kind: "fence", at: [230, 86, 0], s: [26, 48, 5] },

  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "pylon", at: [2, 70, 0], s: [0, 0, 24] },
  { id: "consumo-subestaciones-lineas", stage: "E1", kind: "pylon", at: [2, 152, 0], s: [0, 0, 24] },
  { id: "consumo-convenios-actores", stage: "E1", kind: "section", at: [70, 88, 0], s: [9, 8, 6] },
  { id: "consumo-convenios-actores", stage: "E1", kind: "section", at: [70, 132, 0], s: [9, 8, 6] },
  { id: "consumo-medicion-red", stage: "E2", kind: "ahu", at: [166, 60, 0], s: [10, 8, 6] },
  { id: "consumo-medicion-red", stage: "E2", kind: "ahu", at: [166, 116, 0], s: [10, 8, 6] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "tank", at: [62, 56, 0], s: [5, 10, 0] },
  { id: "respaldo-depositos-chimeneas", stage: "E3", kind: "chimney", at: [214, 100, 0], s: [1.6, 17, 0] },
  { id: "renovables-fv-flotante", stage: "E4", kind: "solar", at: [92, 148, 0], s: [46, 22, 0] },
  { id: "renovables-fv-flotante", stage: "E4", kind: "solar", at: [150, 148, 0], s: [46, 22, 0] },
  { id: "renovables-produccion-pvgis", stage: "E4", kind: "section", at: [206, 150, 0], s: [12, 9, 7] },
  { id: "renovables-huella-miteco", stage: "E4", kind: "tank", at: [230, 150, 0], s: [5, 10, 0] },
  { id: "renovables-compromiso-2030", stage: "E4", kind: "compromise", at: [252, 140, 0], s: [20, 18, 10] },
];

interface LineSpec { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number; dashed?: boolean }

const LINES: LineSpec[] = [
  { a: [6, 98, 22], b: [16, 100, 12], r: 1.6, color: FLOW.publica },
  { a: [6, 128, 22], b: [16, 132, 12], r: 1.6, color: FLOW.publica },
  { a: [16, 100, 12], b: [50, 100, 10], r: 2.4, color: FLOW.publica },
  { a: [16, 132, 12], b: [50, 132, 10], r: 2.4, color: FLOW.publica },
  { a: [50, 100, 10], b: [88, 100, 10], r: 2.6, color: FLOW.publica },
  { a: [50, 132, 10], b: [88, 132, 10], r: 2.6, color: FLOW.publica },
  { a: [64, 104, 7], b: [88, 104, 7], r: 1.6, color: FLOW.publica, speed: 2 },
  { a: [88, 100, 10], b: [180, 100, 10], r: 2.8, color: FLOW.consumo },
  { a: [88, 132, 10], b: [180, 132, 10], r: 2.8, color: FLOW.consumo },
  { a: [100, 60, 6], b: [100, 148, 6], r: 1.8, color: FLOW.consumo, speed: 2.1 },
  { a: [132, 60, 6], b: [132, 148, 6], r: 1.8, color: FLOW.consumo, speed: 2.1 },
  { a: [166, 60, 6], b: [166, 148, 6], r: 1.8, color: FLOW.consumo, speed: 2.1 },
  { a: [56, 70, 6], b: [88, 70, 6], r: 2, color: FLOW.respaldo },
  { a: [56, 162, 6], b: [88, 162, 6], r: 2, color: FLOW.respaldo },
  { a: [226, 70, 6], b: [180, 70, 6], r: 2, color: FLOW.respaldo },
  { a: [226, 162, 6], b: [180, 162, 6], r: 2, color: FLOW.respaldo },
  { a: [36, 69, 7], b: [36, 56, 7], r: 1.6, color: FLOW.respaldo },
  { a: [36, 163, 7], b: [36, 150, 7], r: 1.6, color: FLOW.respaldo },
  { a: [236, 100, 8], b: [236, 150, 8], r: 1.6, color: FLOW.respaldo, speed: 2.4 },
  { a: [92, 160, 6], b: [180, 160, 6], r: 2, color: FLOW.renovable, dashed: true, speed: 2.6 },
  { a: [150, 160, 6], b: [252, 150, 8], r: 1.8, color: FLOW.renovable, dashed: true, speed: 2.6 },
  { a: [206, 156, 7], b: [206, 148, 7], r: 1.4, color: FLOW.renovable, dashed: true },
  { a: [252, 146, 10], b: [252, 100, 10], r: 1.8, color: FLOW.renovable, dashed: true, speed: 3 },
];

const MAIN_FLOW: [number, number, number][] = [
  [6, 98, 22], [16, 100, 12], [50, 100, 10], [88, 100, 10], [132, 100, 10],
  [180, 100, 10], [226, 70, 6], [180, 160, 6], [150, 160, 6], [252, 150, 8],
];
const MAIN_PATH = MAIN_FLOW.map((p, i) => `${i === 0 ? "M" : "L"} ${f(P(...p)[0])} ${f(P(...p)[1])}`).join(" ");

export function EnergyProcessFigure({
  currentId,
  onSelect,
}: {
  currentId: string;
  onSelect?: (id: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const activeId = hovered ?? pinned ?? currentId;
  const open = hovered !== null || pinned !== null;
  const readout = nodeById.get(activeId)?.readout ?? "3.279,97 GWh/año";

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
          <span className="wm-corner" data-corner="title">Ciclo de la energía · CAR</span>
          <span className="wm-corner" data-corner="hint">Pasa el cursor · energía en movimiento</span>
          <span className="wm-corner" data-corner="readout">{readout}</span>
        </div>

        <svg className="wm-svg" viewBox="120 120 1380 880" role="img" aria-label="Figura dinámica de ingeniería del sistema eléctrico del campus">
          <IsoPlane x={-12} y={-12} z={-6} w={300} d={182} cls="wm-ground" />

          <g className="wm-pipes">
            {LINES.map((l, i) => <IsoLine key={`l${i}`} {...l} />)}
          </g>

          {OBJECTS.map((o, i) => {
            const known = o.id ? nodeById.has(o.id) : false;
            const isActive = o.id ? activeId === o.id : false;
            const children = renderObj(o);
            if (o.kind === "road") return <g className="em-deco" key={`d${i}`}>{children}</g>;
            return (
              <g
                key={`${o.stage}-${o.kind}-${i}`}
                className={`wm-part ${isActive ? "active" : ""}`}
                onMouseEnter={() => o.id && known && hover(o.id)}
                onClick={() => select(o.id ?? `deco-${i}`, o.stage)}
                role="button"
                tabIndex={0}
                aria-label={o.id && known ? nodeById.get(o.id)?.title ?? o.kind : o.kind}
              >
                {children}
              </g>
            );
          })}

          <path className="em-main-flow" d={MAIN_PATH} />
          {[0, 6.5, 13].map((begin, i) => (
            <g key={i} className="em-bolt-g">
              <polygon className="em-bolt" points="0,-6 4,0 0,6 -4,0" />
              <animateMotion dur="19.5s" begin={`${begin}s`} repeatCount="indefinite" path={MAIN_PATH} />
            </g>
          ))}
        </svg>

        {!open && (
          <div className="wm-hint">
            <ShapeGlyph shape="bolt" size={18} color="currentColor" />
            Pasa el cursor sobre cualquier pieza de la figura; clic para ir a su tarjeta
          </div>
        )}
      </div>
    </div>
  );
}
