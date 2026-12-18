"use client";

import React, { useState } from "react";
import { FLAT } from "./data/content";
import { ShapeGlyph } from "./conventions";
import type { Subsection } from "./data/types";

const BRANCH_ID = "rama-rechazo-osmosis";
const BRANCH_READOUT = "4.717,3 µS/cm";

const FLOW = {
  bruta: "#2f7fc1",
  tratada: "#17a398",
  domestica: "#2e7d5b",
  pluviales: "#6baed6",
  sanitarias: "#7e57a2",
  rechazo: "#e07b39",
  respaldo: "#b8912f",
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

function IsoBox({ x, y, z, w, d, h, lit }: { x: number; y: number; z: number; w: number; d: number; h: number; lit?: boolean }) {
  const T = (a: number, b: number, c: number) => P(a, b, c);
  const top: [number, number][] = [T(x, y, z + h), T(x + w, y, z + h), T(x + w, y + d, z + h), T(x, y + d, z + h)];
  const front: [number, number][] = [T(x, y + d, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x, y + d, z)];
  const side: [number, number][] = [T(x + w, y, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x + w, y, z)];
  return (
    <>
      <Poly ps={side} cls={lit ? "wm-lit" : "wm-side"} keyName="s" />
      <Poly ps={front} cls={lit ? "wm-lit" : "wm-front"} keyName="f" />
      <Poly ps={top} cls={lit ? "wm-lit" : "wm-top"} keyName="t" />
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
      {level && <ellipse className="wm-water-level" cx={X} cy={Yt + ry * 0.3} rx={rx * 0.86} ry={ry * 0.86} />}
    </>
  );
}

function IsoPlane({ x, y, z, w, d, cls, wave }: { x: number; y: number; z: number; w: number; d: number; cls: string; wave?: boolean }) {
  const top: [number, number][] = [], bot: [number, number][] = [];
  for (let n = 0; n <= 10; n++) {
    const xx = x + (w * n) / 10;
    const off = wave ? Math.sin(n * 0.9) * 2.4 : 0;
    top.push(P(xx, y + off, z));
    bot.push(P(xx, y + d + off, z));
  }
  return <Poly ps={[...top, ...bot.reverse()]} cls={cls} keyName="wp" />;
}

function IsoPipe({ a, b, r, color, speed = 1.6 }: { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number }) {
  const p0 = P(...a), p1 = P(...b);
  const d = `M ${f(p0[0])} ${f(p0[1])} L ${f(p1[0])} ${f(p1[1])}`;
  const wdt = Math.max(2.5, 2 * r * SC * 0.7);
  return (
    <>
      <path className="wm-pipe" d={d} strokeWidth={wdt} />
      <path className="wm-pipe-hi" d={d} strokeWidth={Math.max(1, wdt * 0.2)} />
      <path className="wm-water-flow" d={d} stroke={color} strokeWidth={Math.max(2, wdt * 0.5)} style={{ animationDuration: `${speed}s` }} />
    </>
  );
}

function IsoWheel({ x, y, z, r, lit }: { x: number; y: number; z: number; r: number; lit?: boolean }) {
  const [X, Y] = P(x, y, z);
  const rx = 1.2247 * r * SC, ry = 0.7071 * r * SC;
  const cls = lit ? "wm-wheel-lit" : "wm-wheel";
  return (
    <>
      <ellipse className={cls} cx={X} cy={Y} rx={rx} ry={ry} />
      <path className={cls} d={`M ${f(X - rx)} ${f(Y)} L ${f(X + rx)} ${f(Y)} M ${f(X)} ${f(Y - ry)} L ${f(X)} ${f(Y + ry)}`} />
    </>
  );
}

function GableRoof({ x, y, z, w, d, rise }: { x: number; y: number; z: number; w: number; d: number; rise: number }) {
  const l: [number, number][] = [P(x, y, z), P(x + w, y, z), P(x + w, y + d / 2, z + rise), P(x, y + d / 2, z + rise)];
  const r: [number, number][] = [P(x, y + d / 2, z + rise), P(x + w, y + d / 2, z + rise), P(x + w, y + d, z), P(x, y + d, z)];
  const truss: React.ReactNode[] = [];
  for (let i = 0; i <= 4; i++) {
    const xx = x + (w * i) / 4;
    truss.push(<path key={`t${i}`} className="wm-detail" d={pts([P(xx, y, z), P(xx, y + d / 2, z + rise), P(xx, y + d, z)])} />);
  }
  return (
    <>
      <Poly ps={l} cls="wm-top" keyName="gl" />
      <Poly ps={r} cls="wm-side" keyName="gr" />
      <Poly ps={l} cls="wm-edge" keyName="gle" />
      <Poly ps={r} cls="wm-edge" keyName="gre" />
      {truss}
    </>
  );
}

function Ladder({ x, y, z, h }: { x: number; y: number; z: number; h: number }) {
  const out: React.ReactNode[] = [];
  out.push(<path key="a" className="wm-detail" d={pts([P(x, y, z), P(x, y, z + h)])} />);
  out.push(<path key="b" className="wm-detail" d={pts([P(x + 3, y, z), P(x + 3, y, z + h)])} />);
  for (let i = 0; i <= 6; i++) out.push(<path key={`r${i}`} className="wm-detail" d={pts([P(x, y, z + (h * i) / 6), P(x + 3, y, z + (h * i) / 6)])} />);
  return out;
}

function Bottles({ x, y, z, count = 3 }: { x: number; y: number; z: number; count?: number }) {
  return Array.from({ length: count }, (_, i) => (
    <React.Fragment key={i}>
      <IsoCyl x={x + i * 5} y={y} z={z} r={1.8} h={6} level />
      <IsoCyl x={x + i * 5} y={y} z={z + 6} r={0.8} h={2} />
    </React.Fragment>
  ));
}

function Sprinkler({ a, b, z }: { a: [number, number]; b: [number, number]; z: number }) {
  const out: React.ReactNode[] = [<IsoPipe key="p" a={[a[0], a[1], z]} b={[b[0], b[1], z]} r={1.3} color={FLOW.rechazo} speed={2.2} />];
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    out.push(<IsoPipe key={`n${i}`} a={[x, y, z]} b={[x, y, z - 2]} r={0.7} color={FLOW.rechazo} />);
    const [cx, cy] = P(x, y, z - 4);
    out.push(<circle key={`d${i}`} className="wm-drop" cx={cx} cy={cy} r={1.6} />);
  }
  return out;
}

function Chamber({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  return (
    <>
      <IsoBox x={x} y={y} z={z - 4} w={w} d={d} h={2} />
      <IsoBox x={x} y={y} z={z - 4} w={w} d={3} h={h} />
      <IsoBox x={x} y={y + d - 3} z={z - 4} w={w} d={3} h={h} />
      <IsoBox x={x + w - 3} y={y} z={z - 4} w={3} d={d} h={h} />
      <IsoPlane x={x + 3} y={y + 3} z={z - 1} w={w - 6} d={d - 6} cls="wm-water-plane" />
      <IsoPipe a={[x - 6, y + d / 2, z]} b={[x + w + 6, y + d / 2, z]} r={1.6} color={FLOW.pluviales} />
      <IsoWheel x={x + w / 2} y={y + d / 2} z={z + 2} r={3} lit />
    </>
  );
}

function Gate({ x, y, z, w, h }: { x: number; y: number; z: number; w: number; h: number }) {
  return (
    <>
      <IsoBox x={x} y={y} z={z} w={w} d={3} h={h} />
      {[1, 2, 3, 4, 5].map((n) => (
        <path key={n} className="wm-detail" d={pts([P(x + (w * n) / 6, y, z), P(x + (w * n) / 6, y, z + h)])} />
      ))}
      <IsoWheel x={x + w / 2} y={y} z={z + h + 2} r={3.6} lit />
    </>
  );
}

/* ---------------- object kinds ---------------- */

type Kind =
  | "canal" | "valve" | "solar" | "basin" | "reservoir" | "pta" | "clarifier" | "tank" | "uf" | "ro"
  | "chemical" | "genset" | "halls" | "sprinkler" | "panel" | "belly" | "tower" | "separator" | "ravine"
  | "river" | "manhole" | "chamber" | "purge";

interface Obj { id?: string; stage?: string; kind: Kind; at: [number, number, number]; s: [number, number, number]; count?: number; lit?: boolean }

function renderObj(o: Obj): React.ReactNode {
  const [x, y, z] = o.at;
  const [w, d, h] = o.s;
  switch (o.kind) {
    case "canal":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={3} h={h} />
          <IsoBox x={x} y={y + d - 3} z={z} w={w} d={3} h={h} />
          <IsoPlane x={x + 2} y={y + 3} z={h * 0.62} w={w - 4} d={d - 6} cls="wm-water-plane" wave />
          <path className="wm-ripple" d={pts([P(x + 4, y + d / 2, h * 0.64), P(x + w - 4, y + d / 2, h * 0.64)])} />
          <Gate x={x + w * 0.58} y={y + d / 2} z={h * 0.62} w={8} h={9} />
        </>
      );
    case "valve":
      return (
        <>
          <IsoPipe a={[x, y, z]} b={[x + w, y, z]} r={d} color={FLOW.bruta} />
          <IsoBox x={x + w / 2 - 5} y={y - 4} z={z - 3} w={10} d={8} h={6} />
          <IsoWheel x={x + w / 2} y={y} z={z + 7} r={4.6} lit />
          <IsoWheel x={x + w * 0.22} y={y} z={z + 5} r={2.6} />
        </>
      );
    case "solar":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          {[0, 1, 2].map((n) => (
            <Poly key={n} ps={[P(x + 2 + n * 7, y + 2, z + h), P(x + 7 + n * 7, y + 2, z + h), P(x + 7 + n * 7, y + 7, z + h + 2), P(x + 2 + n * 7, y + 7, z + h + 2)]} cls="wm-lit" keyName="s" />
          ))}
          {[0, 1, 2].map((n) => (
            <path key={`p${n}`} className="wm-detail" d={pts([P(x, y + d + 3 + n * 3, z), P(x + w, y + d + 3 + n * 3, z)])} />
          ))}
          <IsoPlane x={x + w} y={y + d + 2} z={0.5} w={14} d={4} cls="wm-water-plane" wave />
          {[0, 1, 2].map((n) => {
            const [cx, cy] = P(x + 6 + n * 5, y + 6, z + h + 16);
            return <circle key={`c${n}`} className="wm-cloud" cx={cx} cy={cy} r={3} />;
          })}
        </>
      );
    case "basin":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={3} h={h} />
          <IsoBox x={x} y={y + d - 3} z={z} w={w} d={3} h={h} />
          <IsoBox x={x} y={y} z={z} w={3} d={d} h={h} />
          <IsoBox x={x + w - 3} y={y} z={z} w={3} d={d} h={h} />
          <IsoPlane x={x + 3} y={y + 3} z={h * 0.6} w={w - 6} d={d - 6} cls="wm-water-plane" wave />
          <ellipse className="wm-water-level" cx={P(x + w / 2, y + d / 2, h * 0.6)[0]} cy={P(x + w / 2, y + d / 2, h * 0.6)[1]} rx={18} ry={10} />
          <path className="wm-ripple" d={pts([P(x + 5, y + d / 2, h * 0.62), P(x + w - 5, y + d / 2, h * 0.62)])} />
        </>
      );
    case "reservoir": {
      const out: React.ReactNode[] = [];
      for (let i = 0; i < (o.count ?? 1); i++) {
        const cx = x + i * (w * 2.5);
        out.push(
          <React.Fragment key={i}>
            <IsoCyl x={cx} y={y} z={z} r={w} h={d} level />
            <Ladder x={cx + w * 0.9} y={y + w * 0.5} z={z} h={d} />
            <IsoWheel x={cx} y={y} z={z + d + 1} r={w * 0.45} lit={i === 0} />
          </React.Fragment>,
        );
      }
      return out;
    }
    case "pta":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={6} />
          <IsoBox x={x} y={y} z={z + 6} w={3} d={d} h={h} />
          <IsoBox x={x} y={y + d - 3} z={z + 6} w={w} d={3} h={h * 0.6} />
          <IsoBox x={x + w - 3} y={y} z={z + 6} w={3} d={d} h={h} />
          <Poly ps={[P(x + 3, y + 3, z + 6 + h), P(x + w - 3, y + 3, z + 6 + h), P(x + w - 3, y + d - 3, z + 6 + h), P(x + 3, y + d - 3, z + 6 + h)]} cls="wm-edge" keyName="frame" />
          {[0, 1, 2, 3].map((n) => (
            <IsoCyl key={n} x={x + 8 + n * 11} y={y + 8} z={z + 6} r={2.6} h={8 + (n % 2) * 3} lit={n === 2} level />
          ))}
          {[0, 1, 2].map((n) => (
            <IsoPipe key={`q${n}`} a={[x + 6, y + 20 + n * 5, z + 12]} b={[x + w - 6, y + 20 + n * 5, z + 12]} r={1.2} color={FLOW.tratada} />
          ))}
          <IsoWheel x={x + w - 8} y={y + d / 2} z={z + 6 + h} r={3.4} lit />
        </>
      );
    case "clarifier":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={h} level />
          <IsoWheel x={x} y={y} z={z + h + 0.5} r={w * 0.7} lit />
          <IsoBox x={x - w - 3} y={y - 2} z={z} w={4} d={4} h={h * 0.8} />
        </>
      );
    case "tank": {
      return Array.from({ length: o.count ?? 1 }, (_, i) => {
        const cx = x + (o.count && o.count > 1 ? (i % 3) * (w * 2.6) : 0);
        const cy = y + (o.count && o.count > 3 ? Math.floor(i / 3) * (w * 2.6) : o.count && o.count > 1 ? i * (w * 2.6) : 0);
        return <IsoCyl key={i} x={cx} y={cy} z={z} r={w} h={d} lit={o.lit} level />;
      });
    }
    case "uf":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={3} />
          {[0, 1, 2, 3].map((n) => (
            <IsoCyl key={n} x={x + 2 + n * 3.2} y={y + d / 2} z={z + 3} r={1.3} h={9} lit={n === 2} level />
          ))}
          <IsoPipe a={[x, y + d / 2, z + 13]} b={[x + w, y + d / 2, z + 13]} r={1.2} color={FLOW.tratada} />
        </>
      );
    case "ro":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={3} />
          {[0, 1, 2].map((n) => (
            <IsoPipe key={n} a={[x, y + 3 + n * 3.5, z + 7]} b={[x + w, y + 3 + n * 3.5, z + 7]} r={1.6} color={FLOW.rechazo} speed={2} />
          ))}
          <IsoWheel x={x + w / 2} y={y + d / 2} z={z + 12} r={3.4} lit />
        </>
      );
    case "chemical":
      return <Bottles x={x} y={y} z={z} count={3} />;
    case "genset": {
      return Array.from({ length: o.count ?? 1 }, (_, i) => {
        const cx = x + i * (w + 3);
        return (
          <React.Fragment key={i}>
            <IsoBox x={cx} y={y} z={z} w={w} d={d} h={h} lit={i === 0} />
            <IsoCyl x={cx + w - 3} y={y + 3} z={z + h} r={2} h={4} />
            <IsoPipe a={[cx + 3, y + 5, z + h]} b={[cx + 3, y + 5, z + h + 12]} r={1.2} color={FLOW.respaldo} speed={3} />
          </React.Fragment>
        );
      });
    }
    case "halls":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={2} />
          <GableRoof x={x} y={y} z={z + h} w={w} d={d} rise={7} />
          <IsoBox x={x + 2} y={y + d - 3} z={z + 2} w={w - 4} d={2} h={h - 2} />
          {[0, 1, 2].map((n) => (
            <IsoCyl key={n} x={x + 5 + n * 10} y={y + 6} z={z + 2} r={2.8} h={7} lit={n === 1} level />
          ))}
          {Sprinkler({ a: [x + 3, y + d / 2], b: [x + w - 3, y + d / 2], z: z + h - 1 })}
          <IsoWheel x={x + w - 4} y={y + d / 2} z={z + h + 5} r={3} />
        </>
      );
    case "sprinkler":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w * 0.55} h={d} level />
          <IsoCyl x={x + w * 0.9} y={y} z={z} r={w * 0.55} h={d} level />
          {Sprinkler({ a: [x, y + d + 4], b: [x + w * 1.6, y + d + 4], z: z + 6 })}
        </>
      );
    case "panel":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={3} h={h} />
          {[1, 2, 3, 4, 5].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + 3, z + (h * n) / 6), P(x + w - 1, y + 3, z + (h * n) / 6)])} />)}
          <IsoPlane x={x} y={y + 3} z={1} w={w} d={5} cls="wm-water-plane" wave />
        </>
      );
    case "belly":
      return Array.from({ length: o.count ?? 3 }, (_, i) => (
        <IsoCyl key={i} x={x + i * (w * 2.7)} y={y} z={z} r={w} h={d} level />
      ));
    case "tower":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          <IsoWheel x={x + w / 2} y={y + d / 2} z={z + h + 1} r={w * 0.36} lit />
          {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 2, y + d, z + (h * n) / 4), P(x + w - 2, y + d, z + (h * n) / 4)])} />)}
        </>
      );
    case "separator":
      return Array.from({ length: o.count ?? 3 }, (_, n) => (
        <IsoPipe key={n} a={[x, y + n * 5, z]} b={[x + w, y + n * 5, z]} r={1.6} color={[FLOW.sanitarias, FLOW.rechazo, FLOW.pluviales][n] ?? FLOW.pluviales} />
      ));
    case "ravine":
      return (
        <>
          <IsoPlane x={x} y={y} z={z} w={w} d={d} cls="wm-water-plane" wave />
          <IsoBox x={x} y={y - 3} z={z - 3} w={w} d={3} h={4} />
          <IsoBox x={x} y={y + d} z={z - 3} w={w} d={3} h={4} />
          <IsoBox x={x - 4} y={y} z={z + 1} w={5} d={d} h={3} />
          <path className="wm-ripple" d={pts([P(x + 3, y + d / 2, z + 0.5), P(x + w - 3, y + d / 2, z + 0.5)])} />
        </>
      );
    case "river":
      return (
        <>
          <IsoPlane x={x} y={y} z={z} w={w} d={d} cls="wm-water-plane" wave />
          <IsoBox x={x} y={y - 3} z={z - 2} w={w} d={3} h={3} />
          <IsoBox x={x} y={y + d} z={z - 2} w={w} d={3} h={3} />
          <path className="wm-ripple" d={pts([P(x + 4, y + d * 0.35, z + 0.5), P(x + w - 4, y + d * 0.35, z + 0.5)])} />
          <path className="wm-ripple" d={pts([P(x + 4, y + d * 0.7, z + 0.5), P(x + w - 4, y + d * 0.7, z + 0.5)])} />
        </>
      );
    case "manhole":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} />
          <IsoWheel x={x} y={y} z={z + d} r={w * 0.7} lit />
        </>
      );
    case "chamber":
      return <Chamber x={x} y={y} z={z} w={w} d={d} h={h} />;
    case "purge":
      return (
        <>
          <IsoPipe a={[x, y, z]} b={[x + w, y, z]} r={2} color={FLOW.pluviales} />
          <IsoWheel x={x + w / 2} y={y} z={z + 4} r={3} />
        </>
      );
  }
}

/* ---------------- the engineering figure ---------------- */

const OBJECTS: Obj[] = [
  { id: "captacion-canal-imperial-aragon", kind: "canal", at: [0, 112, 0], s: [56, 16, 9] },
  { id: "captacion-red-municipal-zaragoza", kind: "valve", at: [2, 138, 7], s: [44, 3.2, 0] },
  { id: "captacion-poligono-empresarium", kind: "valve", at: [2, 152, 7], s: [44, 2.8, 0] },
  { id: "captacion-pluvial", kind: "solar", at: [8, 82, 0], s: [22, 18, 12] },

  { id: "regulacion-balsa-regulacion", kind: "basin", at: [60, 100, 0], s: [32, 26, 10] },
  { id: "regulacion-reservorios-agua-bruta", kind: "reservoir", at: [94, 86, 0], s: [11, 24, 0], count: 2 },
  { stage: "07", kind: "purge", at: [98, 132, 5], s: [16, 0, 0] },

  { id: "tratamiento-planta-pta", kind: "pta", at: [112, 64, 0], s: [52, 44, 13] },
  { id: "tratamiento-clarificacion", kind: "clarifier", at: [120, 74, 6], s: [6.5, 12, 0] },
  { id: "tratamiento-tanque-intermedio-1", kind: "tank", at: [136, 70, 6], s: [4.5, 9, 0] },
  { id: "tratamiento-ultrafiltracion", kind: "uf", at: [146, 74, 6], s: [12, 10, 6] },
  { id: "tratamiento-tanque-intermedio-2", kind: "tank", at: [136, 96, 6], s: [4.5, 9, 0] },
  { id: "tratamiento-osmosis-inversa", kind: "ro", at: [118, 94, 6], s: [15, 10, 6], lit: true },
  { id: "tratamiento-almacenamiento-agua-tratada", kind: "tank", at: [168, 76, 0], s: [4.4, 13, 0], count: 5 },
  { id: "tratamiento-respaldo-electrico", kind: "genset", at: [166, 110, 0], s: [13, 9, 8], count: 2 },
  { stage: "08", kind: "chemical", at: [146, 110, 0], s: [0, 0, 0] },

  { id: "distribucion-ahus-naves", kind: "halls", at: [184, 52, 0], s: [36, 26, 16] },
  { id: "distribucion-cabecera-agua-tratada", kind: "valve", at: [176, 92, 9], s: [22, 2.8, 0] },
  { id: "distribucion-refrigeracion-evaporacion-indirecta", kind: "tower", at: [172, 60, 0], s: [12, 12, 15] },
  { id: "distribucion-depositos-servicio", kind: "belly", at: [192, 100, 0], s: [3.4, 9, 0], count: 4 },
  { id: "distribucion-paneles-evaporativos", kind: "panel", at: [206, 58, 0], s: [14, 3, 11] },
  { id: "distribucion-red-domestica", kind: "valve", at: [188, 122, 7], s: [28, 2.4, 0] },
  { id: "distribucion-proteccion-incendios", kind: "sprinkler", at: [220, 104, 0], s: [8, 11, 0] },
  { id: "distribucion-redes-separativas", kind: "separator", at: [222, 126, 5], s: [24, 0, 0], count: 3 },

  { id: "evacuacion-aguas-sanitarias", kind: "manhole", at: [234, 114, 0], s: [6, 3, 0] },
  { id: "evacuacion-red-saneamiento", kind: "valve", at: [240, 128, 6], s: [26, 2.6, 0] },
  { stage: "10", kind: "chamber", at: [244, 82, 0], s: [16, 12, 9] },
  { id: "evacuacion-barranco-casetas", kind: "ravine", at: [246, 58, 0], s: [32, 13, 0] },
  { id: "evacuacion-rio-ebro", kind: "river", at: [264, 42, 0], s: [40, 24, 0] },

  { id: "evacuacion-rechazo-osmosis", kind: "tank", at: [130, 150, 0], s: [5.5, 11, 0], count: 2 },
  { id: "evacuacion-sobrellenado-reservorios", kind: "basin", at: [162, 148, 0], s: [18, 14, 7] },
  { stage: "10", kind: "ravine", at: [192, 146, 0], s: [28, 11, 0] },
  { stage: "10", kind: "river", at: [232, 142, 0], s: [36, 20, 0] },
];

interface PipeSpec { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number }

const PIPES: PipeSpec[] = [
  { a: [56, 120, 5], b: [72, 112, 5], r: 2.6, color: FLOW.bruta },
  { a: [46, 138, 7], b: [60, 120, 7], r: 1.8, color: FLOW.bruta },
  { a: [46, 152, 7], b: [60, 120, 7], r: 1.8, color: FLOW.domestica },
  { a: [30, 100, 6], b: [60, 112, 6], r: 1.8, color: FLOW.pluviales },
  { a: [92, 110, 5], b: [112, 88, 6], r: 2.6, color: FLOW.bruta },
  { a: [104, 86, 5], b: [112, 88, 5], r: 2.4, color: FLOW.bruta },
  { a: [100, 132, 5], b: [114, 132, 5], r: 1.6, color: FLOW.pluviales, speed: 2.4 },
  { a: [164, 88, 6], b: [168, 82, 6], r: 2.4, color: FLOW.tratada },
  { a: [190, 76, 6], b: [176, 92, 9], r: 2.2, color: FLOW.tratada },
  { a: [176, 92, 9], b: [198, 92, 9], r: 2.4, color: FLOW.tratada },
  { a: [184, 78, 10], b: [198, 92, 9], r: 1.8, color: FLOW.tratada },
  { a: [198, 92, 9], b: [220, 92, 9], r: 1.8, color: FLOW.tratada },
  { a: [206, 58, 8], b: [206, 70, 8], r: 1.6, color: FLOW.tratada },
  { a: [188, 122, 7], b: [192, 100, 7], r: 1.8, color: FLOW.domestica },
  { a: [188, 122, 7], b: [220, 104, 7], r: 1.8, color: FLOW.domestica },
  { a: [222, 126, 5], b: [234, 114, 5], r: 1.8, color: FLOW.sanitarias },
  { a: [240, 128, 6], b: [246, 114, 6], r: 1.8, color: FLOW.sanitarias },
  { a: [166, 110, 8], b: [164, 90, 8], r: 1.5, color: FLOW.respaldo, speed: 3 },
  { a: [2, 152, 7], b: [188, 122, 7], r: 1.6, color: FLOW.domestica, speed: 2.8 },
  { a: [246, 58, 2], b: [264, 54, 2], r: 2.2, color: FLOW.rechazo },
  { a: [244, 82, 3], b: [246, 66, 3], r: 1.6, color: FLOW.pluviales, speed: 2.2 },
  { a: [164, 108, 6], b: [176, 92, 9], r: 1.4, color: FLOW.tratada, speed: 2.6 },
  { a: [136, 108, 6], b: [148, 108, 6], r: 1.4, color: FLOW.tratada },
];

const BRANCH_PIPES: PipeSpec[] = [
  { a: [126, 104, 10], b: [126, 150, 5], r: 2.2, color: FLOW.rechazo, speed: 2.2 },
  { a: [126, 150, 5], b: [268, 150, 5], r: 2.6, color: FLOW.rechazo, speed: 1.8 },
  { a: [232, 142, 3], b: [268, 142, 3], r: 1.8, color: FLOW.rechazo, speed: 2.4 },
];
const BRANCH_HIT = [BRANCH_PIPES[0], BRANCH_PIPES[1]]
  .map((q, i) => `${i === 0 ? "M" : "L"} ${f(P(...q.a)[0])} ${f(P(...q.a)[1])} L ${f(P(...q.b)[0])} ${f(P(...q.b)[1])}`)
  .join(" ");

const MAIN_FLOW: [number, number, number][] = [
  [8, 120, 5], [56, 120, 5], [72, 112, 5], [96, 100, 6], [126, 88, 8],
  [168, 80, 8], [180, 92, 9], [202, 92, 9], [224, 126, 6], [246, 64, 2], [284, 52, 2],
];
const MAIN_PATH = MAIN_FLOW.map((p, i) => `${i === 0 ? "M" : "L"} ${f(P(...p)[0])} ${f(P(...p)[1])}`).join(" ");

export function WaterProcessFigure({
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
  const readout = activeId === BRANCH_ID ? BRANCH_READOUT : (nodeById.get(activeId)?.readout ?? "1 PTA");

  const hover = (id: string) => setHovered(id);
  const leave = () => setHovered(null);
  const select = (id: string, stage?: string) => {
    setPinned(id);
    setHovered(null);
    onSelect?.(stage ?? id);
  };

  return (
    <div className="wpf" onMouseLeave={leave}>
      <div className="wpf-caption">
        <span>Pasa el cursor sobre una pieza para ver su lectura · clic para fijarla</span>
      </div>

      <div className="wm-stage">
        <div className="wm-corners" aria-hidden="true">
          <span className="wm-corner" data-corner="fig">Fig 01</span>
          <span className="wm-corner" data-corner="title">Ciclo del agua · CAR</span>
          <span className="wm-corner" data-corner="hint">Pasa el cursor · agua en movimiento</span>
          <span className="wm-corner" data-corner="readout">{readout}</span>
        </div>

        <svg className="wm-svg" viewBox="120 120 1380 880" role="img" aria-label="Figura dinámica de ingeniería del proceso del agua">
          <IsoPlane x={-12} y={-12} z={-6} w={300} d={182} cls="wm-ground" />

          <g className="wm-pipes">
            {PIPES.map((p, i) => <IsoPipe key={`p${i}`} {...p} />)}
          </g>

          {OBJECTS.map((o, i) => {
            const id = o.id;
            const known = id ? nodeById.has(id) : false;
            const isActive = id ? activeId === id : false;
            const children = renderObj(o);
            if (!known) return (
              <g
                className="wm-deco"
                key={`d${i}`}
                onClick={() => o.stage && select(`deco-${i}`, o.stage)}
                role="button"
                tabIndex={0}
                aria-label={o.kind}
              >
                {children}
              </g>
            );
            return (
              <g
                key={`${id}-${i}`}
                className={`wm-part ${isActive ? "active" : ""}`}
                onMouseEnter={() => hover(id!)}
                onClick={() => select(id!)}
                role="button"
                tabIndex={0}
                aria-label={nodeById.get(id!)?.title ?? o.kind}
              >
                {children}
              </g>
            );
          })}

          <g
            className={`wm-branch ${activeId === BRANCH_ID ? "active" : ""}`}
            onMouseEnter={() => hover(BRANCH_ID)}
            onClick={() => select(BRANCH_ID)}
            role="button"
            tabIndex={0}
            aria-label="Rama de rechazo de ósmosis y salmuera"
          >
            {BRANCH_PIPES.map((p, i) => <IsoPipe key={`b${i}`} {...p} />)}
            <path className="wm-branch-hit" d={BRANCH_HIT} />
            <IsoWheel x={126} y={104} z={12} r={4} lit />
          </g>

          <path className="wm-main-flow" d={MAIN_PATH} />
          {[0, 6.5, 13].map((begin, i) => (
            <circle key={i} className="wm-drop" r={5}>
              <animateMotion dur="19.5s" begin={`${begin}s`} repeatCount="indefinite" path={MAIN_PATH} />
            </circle>
          ))}
        </svg>

        {!open && (
          <div className="wm-hint">
            <ShapeGlyph shape="drop" size={18} color="currentColor" />
            Pasa el cursor sobre cualquier pieza de la figura para abrir su panel de información
          </div>
        )}
      </div>
    </div>
  );
}
