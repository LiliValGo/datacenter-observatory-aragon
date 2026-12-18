"use client";

import React, { useMemo, useState } from "react";
import { CHAPTERS, FLAT } from "./data/content";
import { ShapeGlyph } from "./conventions";
import type { Chapter, DataRow, Subsection } from "./data/types";

const STAGE_NS = ["06", "07", "08", "09", "10"];
const PTA_STEP_NS = ["8.2", "8.3", "8.4", "8.5", "8.6"];
const CHAIN_NS = ["10.3", "10.4", "10.5", "10.6"];
const BRANCH_ID = "rama-rechazo-osmosis";
const PTA_ID = "tratamiento-planta-pta";

const FLOW = {
  bruta: "#2f7fc1",
  tratada: "#17a398",
  domestica: "#2e7d5b",
  pluviales: "#6baed6",
  sanitarias: "#7e57a2",
  rechazo: "#e07b39",
  respaldo: "#b8912f",
};

const LEGEND: { label: string; color: string }[] = [
  { label: "Agua bruta", color: FLOW.bruta },
  { label: "Agua tratada", color: FLOW.tratada },
  { label: "Red doméstica / PCI", color: FLOW.domestica },
  { label: "Pluviales", color: FLOW.pluviales },
  { label: "Aguas sanitarias", color: FLOW.sanitarias },
  { label: "Rechazo / excedentes", color: FLOW.rechazo },
  { label: "Energía de respaldo", color: FLOW.respaldo },
];

interface Located { chapter: Chapter; sub: Subsection }

const WATER_COLUMNS = CHAPTERS.filter((c) => STAGE_NS.includes(c.n));
const nodeById = new Map<string, Located>();
for (const f of FLAT) nodeById.set(f.sub.id, { chapter: f.chapter, sub: f.sub });

const PTA_STEPS = (WATER_COLUMNS.find((c) => c.id === "agua-tratamiento")?.subsections ?? [])
  .filter((s) => PTA_STEP_NS.includes(s.n));
const CHAIN_STEPS = (WATER_COLUMNS.find((c) => c.id === "agua-evacuacion")?.subsections ?? [])
  .filter((s) => CHAIN_NS.includes(s.n));

const BRANCH_SUB: Subsection = {
  id: BRANCH_ID,
  n: "R",
  title: "Rechazo de ósmosis · salmuera",
  subtitle: "Corriente de rechazo de la PTA → Sobrellenado de reservorios → Barranco de Las Casetas → Río Ebro",
  intro:
    "La rama naranja nace del proceso de Ósmosis inversa representado dentro de la PTA y recoge la corriente de rechazo salino. Se compone de los dos depósitos de salmuera de 1.698 m³, la descarga de excedentes por sobrellenado de los reservorios, el Barranco de Las Casetas como cauce receptor elegido frente al Val de las Vacas y el Río Ebro como destino final, con punto de control PC1 y arqueta de muestreo.",
  figure: "rechazoOsmosis",
  shape: "wave",
  readout: "4.717,3 µS/cm",
  correspondencia:
    "Figura evaluada: la forma naranja sale del proceso «Ósmosis inversa» representado dentro de la «Planta de tratamiento de agua · PTA» y recorre la cadena del diagrama 01 —Rechazo de ósmosis · salmuera, Sobrellenado de reservorios, Barranco de Las Casetas y Río Ebro—; corresponde al flujo «Rechazo / excedentes» de la leyenda, no a un objeto metafórico.",
  data: CHAIN_STEPS.flatMap((s) =>
    s.data.slice(0, 6).map((d) => ({ ...d, k: `${s.n} ${s.title} · ${d.k}` })),
  ),
  highlights: (CHAIN_STEPS[0]?.highlights ?? []).slice(0, 3),
  impacts: CHAIN_STEPS[0]?.impacts ?? { pos: [], neg: [] },
  nota: "Panel de la rama de rechazo: agrupa la información de los cuatro procesos de evacuación que aparecen en el recorte del diagrama, con sus cifras y Referencias de página originales.",
  fuentes: "AAI págs. 28, 45, 57–61 · CHE expedientes 2025-S-433 / 2024-OU-448 · Anexo II.B y Anexo III",
};
const BRANCH_LOCATED: Located = {
  chapter: WATER_COLUMNS.find((c) => c.id === "agua-evacuacion") ?? WATER_COLUMNS[4],
  sub: BRANCH_SUB,
};

function SourceBadge({ src }: { src?: string }) {
  if (!src) return null;
  return <span className={`badge badge-${src}`}>{src === "aai" ? "AAI oficial" : src === "est" ? "est. / derivado" : "pendiente"}</span>;
}

function PanelContent({
  loc, onSelect, ptaSteps, chain,
}: {
  loc: Located;
  onSelect?: (id: string) => void;
  ptaSteps: Subsection[];
  chain: Subsection[];
}) {
  const { chapter, sub } = loc;
  const isPta = sub.id === PTA_ID;
  const isBranch = sub.id === BRANCH_ID;
  return (
    <>
      <div className="wpf-panel-head">
        <div>
          <span className="wpf-panel-kicker">Panel de información · Etapa {chapter.n} · {chapter.title}</span>
          <h3>{sub.n !== "R" ? `${sub.n} · ` : ""}{sub.title}</h3>
          <p className="wpf-panel-sub">{sub.subtitle}</p>
        </div>
        <span className="wpf-panel-readout">{sub.readout}</span>
      </div>

      <div className="wpf-panel-intro">{sub.intro}</div>

      {isPta && (
        <div className="wpf-steps">
          <h4>Procesos que se realizan en la PTA · panel de información</h4>
          <div className="wpf-steps-grid">
            {ptaSteps.map((s) => (
              <button key={s.id} className="wpf-step" onClick={() => onSelect?.(s.id)}>
                <span className="wpf-step-n">{s.n}</span>
                <span className="wpf-step-body">
                  <span className="wpf-step-title">{s.title}</span>
                  <span className="wpf-step-value">{s.readout}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="wpf-steps-note">Estos cinco procesos se describen en este panel y se representan como piezas internas de la PTA de la figura; no son nodos independientes.</p>
        </div>
      )}

      {isBranch && (
        <div className="wpf-steps">
          <h4>Cadena de la rama de rechazo · imagen 3</h4>
          <div className="wpf-steps-grid">
            {chain.map((s) => (
              <button key={s.id} className="wpf-step" onClick={() => onSelect?.(s.id)}>
                <span className="wpf-step-n">{s.n}</span>
                <span className="wpf-step-body">
                  <span className="wpf-step-title">{s.title}</span>
                  <span className="wpf-step-value">{s.readout}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="wpf-panel-section">
        <h4>Datos del proceso <span>{sub.data.length} registros</span></h4>
        <div className="wpf-data-grid">
          {sub.data.map((d: DataRow, i: number) => (
            <div className="data-row" key={`${d.k}-${i}`}>
              <span className="data-glyph"><ShapeGlyph shape={d.shape} size={19} color="currentColor" /></span>
              <div>
                <div className="data-k">{d.k}</div>
                <div className="data-v">{d.v}</div>
              </div>
              <div className="data-meta">
                <SourceBadge src={d.src} />
                {d.ref && <span className="data-ref">{d.ref}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="wpf-panel-section">
        <h4>Aspectos altamente importantes</h4>
        <div className="wpf-hl-grid">
          {sub.highlights.map((h, i) => (
            <div className="wpf-hl" key={i}>
              <span className="wpf-hl-label">{h.label}</span>
              <span className="wpf-hl-value">{h.value}</span>
              <span className="wpf-hl-detail">{h.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="wpf-panel-section">
        <h4>Impactos y contrapesos</h4>
        <div className="wpf-impact-grid">
          <div>
            <span className="wpf-impact-label pos">Impactos positivos</span>
            <ul>{sub.impacts.pos.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
          <div>
            <span className="wpf-impact-label neg">Impactos negativos y riesgos</span>
            <ul>{sub.impacts.neg.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        </div>
      </div>

      {sub.correspondencia && (
        <div className="wpf-eval">
          <span className="wpf-eval-label">Evaluación de correspondencia · diagrama 01</span>
          <p>{sub.correspondencia}</p>
        </div>
      )}
      <div className="wpf-panel-foot">
        <span>{sub.nota}</span>
        <span className="wpf-fuentes">Fuentes: {sub.fuentes}</span>
        {!isBranch && (
          <button className="btn btn-accent" onClick={() => onSelect?.(sub.id)}>Abrir subcapítulo →</button>
        )}
      </div>
    </>
  );
}

/* ---------------- isometric kit ---------------- */

const A = 0.8660254, B = 0.5, SC = 3;
const P = (x: number, y: number, z = 0): [number, number] => [
  700 + (x - y) * A * SC,
  290 + (x + y) * B * SC - z * SC,
];
const f = (n: number) => n.toFixed(1);
const pts = (ps: [number, number][]) => ps.map((p) => `${f(p[0])},${f(p[1])}`).join(" ");
const K = 0.5523;

function Poly({ ps, cls, keyName }: { ps: [number, number][]; cls: string; keyName: string }) {
  return <polygon key={keyName} className={cls} points={pts(ps)} />;
}

function IsoBox({ x, y, z, w, d, h, lit }: { x: number; y: number; z: number; w: number; d: number; h: number; lit?: boolean }) {
  const T = (a: number, b: number, c: number) => P(a, b, c);
  const top: [number, number][] = [T(x, y, z + h), T(x + w, y, z + h), T(x + w, y + d, z + h), T(x, y + d, z + h)];
  const front: [number, number][] = [T(x, y + d, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x, y + d, z)];
  const side: [number, number][] = [T(x + w, y, z + h), T(x + w, y + d, z + h), T(x + w, y + d, z), T(x + w, y, z)];
  const c = lit ? "wm-lit" : "";
  return (
    <>
      <Poly ps={side} cls={lit ? "wm-lit" : "wm-side"} keyName="s" />
      <Poly ps={front} cls={lit ? "wm-lit" : "wm-front"} keyName="f" />
      <Poly ps={top} cls={lit ? "wm-lit" : "wm-top"} keyName="t" />
      <Poly ps={top} cls="wm-edge" keyName="te" />
      <Poly ps={front} cls="wm-edge" keyName="fe" />
      <Poly ps={side} cls="wm-edge" keyName="se" />
      {c && <Poly ps={top} cls="wm-lit-glow" keyName="lg" />}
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

/* ---------------- object kinds ---------------- */

type Kind = "canal" | "valve" | "basin" | "tank" | "tower" | "rack" | "panel" | "building" | "roof" | "genset" | "manhole" | "separator" | "plane" | "cloud";
interface Obj { id: string; kind: Kind; at: [number, number, number]; s: [number, number, number]; count?: number; lit?: boolean }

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
          <IsoWheel x={x + w * 0.62} y={y + d / 2} z={h + 5} r={4} lit />
        </>
      );
    case "valve":
      return (
        <>
          <IsoPipe a={[x, y, z]} b={[x + w, y, z]} r={d} color={FLOW.bruta} />
          <IsoBox x={x + w / 2 - 5} y={y - 4} z={z - 3} w={10} d={8} h={6} />
          <IsoWheel x={x + w / 2} y={y} z={z + 7} r={4.6} lit />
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
        </>
      );
    case "tank": {
      const out: React.ReactNode[] = [];
      for (let i = 0; i < (o.count ?? 1); i++) {
        const cx = x + (o.count && o.count > 1 ? (i % 3) * (w * 2.6) : 0);
        const cy = y + (o.count && o.count > 3 ? Math.floor(i / 3) * (w * 2.6) : o.count && o.count > 1 ? i * (w * 2.6) : 0);
        out.push(<IsoCyl key={i} x={cx} y={cy} z={z} r={w} h={d} lit={o.lit} level />);
      }
      return out;
    }
    case "tower":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          <IsoWheel x={x + w / 2} y={y + d / 2} z={z + h + 1} r={w * 0.36} lit />
          {[1, 2, 3].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 2, y + d, z + (h * n) / 4), P(x + w - 2, y + d, z + (h * n) / 4)])} />)}
        </>
      );
    case "rack":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={4} />
          {[0, 1, 2].map((n) => <IsoPipe key={n} a={[x, y + 3 + n * 4, z + 8]} b={[x + w, y + 3 + n * 4, z + 8]} r={1.5} color={o.lit ? FLOW.rechazo : FLOW.tratada} />)}
          <IsoWheel x={x + w / 2} y={y + d / 2} z={z + 12} r={3.6} lit={o.lit} />
        </>
      );
    case "panel":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={3} h={h} />
          {[1, 2, 3, 4].map((n) => <path key={n} className="wm-detail" d={pts([P(x + 1, y + 3, z + (h * n) / 5), P(x + w - 1, y + 3, z + (h * n) / 5)])} />)}
        </>
      );
    case "building":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          <IsoBox x={x + 4} y={y + 4} z={z + h} w={w - 8} d={d - 8} h={2} lit={o.lit} />
          {[0, 1, 2, 3].map((n) => <IsoWheel key={n} x={x + 7 + n * (w - 14) / 3} y={y + d / 2} z={z + h + 3} r={2.6} />)}
        </>
      );
    case "roof":
      return (
        <>
          <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />
          <Poly ps={[P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h + 5), P(x, y + d, z + h + 5)]} cls="wm-top" keyName="roof" />
          <IsoBox x={x + w - 3} y={y + d - 3} z={0} w={3} d={3} h={h + 4} />
          {[0, 1, 2].map((n) => {
            const [cx, cy] = P(x + 4 + n * 7, y + d / 2, z + h + 16);
            return <circle key={n} className="wm-cloud" cx={cx} cy={cy} r={5} />;
          })}
        </>
      );
    case "genset": {
      const out: React.ReactNode[] = [];
      for (let i = 0; i < (o.count ?? 1); i++) {
        const cx = x + i * (w + 3);
        out.push(
          <React.Fragment key={i}>
            <IsoBox x={cx} y={y} z={z} w={w} d={d} h={h} />
            <IsoCyl x={cx + w - 3} y={y + 3} z={z + h} r={2} h={4} />
            <IsoPipe a={[cx + 3, y + 5, z + h]} b={[cx + 3, y + 5, z + h + 12]} r={1.2} color={FLOW.respaldo} />
          </React.Fragment>,
        );
      }
      return out;
    }
    case "manhole":
      return (
        <>
          <IsoCyl x={x} y={y} z={z} r={w} h={d} />
          <IsoWheel x={x} y={y} z={z + d} r={w * 0.7} lit />
        </>
      );
    case "separator": {
      const out: React.ReactNode[] = [];
      for (let n = 0; n < (o.count ?? 3); n++) {
        out.push(<IsoPipe key={n} a={[x, y + n * 5, z]} b={[x + w, y + n * 5, z]} r={1.6} color={[FLOW.sanitarias, FLOW.rechazo, FLOW.pluviales][n] ?? FLOW.pluviales} />);
      }
      return out;
    }
    case "plane":
      return (
        <>
          <IsoPlane x={x} y={y} z={z} w={w} d={d} cls="wm-water-plane" wave />
          <path className="wm-ripple" d={pts([P(x + 3, y + d / 2, z + 0.5), P(x + w - 3, y + d / 2, z + 0.5)])} />
          <IsoBox x={x} y={y - 3} z={z - 2} w={w} d={3} h={3} />
          <IsoBox x={x} y={y + d} z={z - 2} w={w} d={3} h={3} />
        </>
      );
    case "cloud":
      return <IsoBox x={x} y={y} z={z} w={w} d={d} h={h} />;
  }
}

/* ---------------- the single machine ---------------- */

const OBJECTS: Obj[] = [
  { id: "captacion-canal-imperial-aragon", kind: "canal", at: [0, 116, 0], s: [62, 16, 8] },
  { id: "captacion-red-municipal-zaragoza", kind: "valve", at: [2, 140, 7], s: [44, 3.2, 0] },
  { id: "captacion-poligono-empresarium", kind: "valve", at: [2, 154, 7], s: [44, 2.8, 0] },
  { id: "captacion-pluvial", kind: "roof", at: [8, 86, 0], s: [24, 18, 13] },

  { id: "regulacion-balsa-regulacion", kind: "basin", at: [62, 104, 0], s: [32, 26, 10] },
  { id: "regulacion-reservorios-agua-bruta", kind: "tank", at: [94, 88, 0], s: [11, 24, 0], count: 2 },

  { id: "tratamiento-planta-pta", kind: "building", at: [114, 70, 0], s: [50, 42, 6] },
  { id: "tratamiento-clarificacion", kind: "tank", at: [122, 80, 6], s: [6.5, 12, 0] },
  { id: "tratamiento-tanque-intermedio-1", kind: "tank", at: [138, 76, 6], s: [4.5, 9, 0] },
  { id: "tratamiento-ultrafiltracion", kind: "rack", at: [148, 78, 6], s: [13, 11, 6] },
  { id: "tratamiento-tanque-intermedio-2", kind: "tank", at: [138, 100, 6], s: [4.5, 9, 0] },
  { id: "tratamiento-osmosis-inversa", kind: "rack", at: [120, 98, 6], s: [15, 11, 6], lit: true },
  { id: "tratamiento-almacenamiento-agua-tratada", kind: "tank", at: [168, 78, 0], s: [4.4, 13, 0], count: 5 },
  { id: "tratamiento-respaldo-electrico", kind: "genset", at: [168, 112, 0], s: [13, 9, 8], count: 2 },

  { id: "distribucion-cabecera-agua-tratada", kind: "valve", at: [184, 92, 9], s: [22, 2.8, 0] },
  { id: "distribucion-refrigeracion-evaporacion-indirecta", kind: "tower", at: [188, 62, 0], s: [16, 14, 17] },
  { id: "distribucion-depositos-servicio", kind: "tank", at: [194, 102, 0], s: [3.4, 9, 0], count: 4 },
  { id: "distribucion-paneles-evaporativos", kind: "panel", at: [206, 66, 0], s: [14, 3, 11] },
  { id: "distribucion-ahus-naves", kind: "building", at: [210, 84, 0], s: [15, 13, 11] },
  { id: "distribucion-red-domestica", kind: "valve", at: [188, 122, 7], s: [28, 2.4, 0] },
  { id: "distribucion-proteccion-incendios", kind: "tank", at: [222, 106, 0], s: [6.5, 11, 0], count: 2 },
  { id: "distribucion-redes-separativas", kind: "separator", at: [224, 128, 5], s: [24, 0, 0], count: 3 },

  { id: "evacuacion-aguas-sanitarias", kind: "manhole", at: [236, 116, 0], s: [6, 3, 0] },
  { id: "evacuacion-red-saneamiento", kind: "valve", at: [242, 130, 6], s: [26, 2.6, 0] },
  { id: "evacuacion-barranco-casetas", kind: "plane", at: [244, 84, 0], s: [32, 13, 0] },
  { id: "evacuacion-rio-ebro", kind: "plane", at: [262, 54, 0], s: [40, 24, 0] },

  { id: "evacuacion-rechazo-osmosis", kind: "tank", at: [130, 150, 0], s: [5.5, 11, 0], count: 2 },
  { id: "evacuacion-sobrellenado-reservorios", kind: "basin", at: [162, 148, 0], s: [18, 14, 7] },
  { id: "rama-barranco-casetas", kind: "plane", at: [192, 146, 0], s: [28, 11, 0] },
  { id: "rama-rio-ebro", kind: "plane", at: [232, 142, 0], s: [36, 20, 0] },
];

interface PipeSpec { a: [number, number, number]; b: [number, number, number]; r: number; color: string; speed?: number }

const PIPES: PipeSpec[] = [
  { a: [62, 124, 5], b: [76, 116, 5], r: 2.6, color: FLOW.bruta },
  { a: [46, 140, 7], b: [62, 124, 7], r: 1.8, color: FLOW.bruta },
  { a: [46, 154, 7], b: [62, 124, 7], r: 1.8, color: FLOW.domestica },
  { a: [30, 95, 6], b: [62, 116, 6], r: 1.8, color: FLOW.pluviales },
  { a: [94, 108, 4], b: [114, 92, 4], r: 2.8, color: FLOW.bruta },
  { a: [106, 88, 4], b: [114, 92, 4], r: 2.4, color: FLOW.bruta },
  { a: [164, 90, 6], b: [168, 84, 6], r: 2.4, color: FLOW.tratada },
  { a: [190, 78, 6], b: [184, 92, 9], r: 2.2, color: FLOW.tratada },
  { a: [184, 92, 9], b: [206, 92, 9], r: 2.4, color: FLOW.tratada },
  { a: [204, 62, 8], b: [206, 70, 8], r: 1.8, color: FLOW.tratada },
  { a: [206, 92, 9], b: [210, 88, 9], r: 1.8, color: FLOW.tratada },
  { a: [188, 122, 7], b: [194, 102, 7], r: 1.8, color: FLOW.domestica },
  { a: [188, 122, 7], b: [222, 106, 7], r: 1.8, color: FLOW.domestica },
  { a: [224, 128, 5], b: [236, 116, 5], r: 1.8, color: FLOW.sanitarias },
  { a: [242, 130, 6], b: [248, 116, 6], r: 1.8, color: FLOW.sanitarias },
  { a: [168, 112, 8], b: [164, 90, 8], r: 1.5, color: FLOW.respaldo, speed: 3 },
  { a: [2, 154, 7], b: [188, 122, 7], r: 1.6, color: FLOW.domestica, speed: 2.6 },
  { a: [244, 84, 2], b: [262, 66, 2], r: 2.2, color: FLOW.rechazo },
];

const BRANCH_PIPES: PipeSpec[] = [
  { a: [128, 109, 10], b: [128, 150, 5], r: 2.2, color: FLOW.rechazo, speed: 2.2 },
  { a: [128, 150, 5], b: [268, 150, 5], r: 2.6, color: FLOW.rechazo, speed: 1.8 },
];
const BRANCH_HIT = [BRANCH_PIPES[0], BRANCH_PIPES[1]]
  .map((q, i) => `${i === 0 ? "M" : "L"} ${f(P(...q.a)[0])} ${f(P(...q.a)[1])} L ${f(P(...q.b)[0])} ${f(P(...q.b)[1])}`)
  .join(" ");

const MAIN_FLOW: [number, number, number][] = [
  [10, 124, 5], [62, 124, 5], [78, 116, 5], [100, 100, 6], [128, 90, 8],
  [168, 84, 8], [186, 92, 9], [206, 92, 9], [226, 128, 6], [244, 90, 2], [280, 66, 2],
];
const MAIN_PATH = MAIN_FLOW.map((p, i) => `${i === 0 ? "M" : "L"} ${f(P(...p)[0])} ${f(P(...p)[1])}`).join(" ");

export function WaterProcessFigureV1({
  currentId,
  onSelect,
}: {
  currentId: string;
  onSelect?: (id: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const activeId = hovered ?? pinned ?? currentId;
  const active: Located = activeId === BRANCH_ID ? BRANCH_LOCATED : (nodeById.get(activeId) ?? BRANCH_LOCATED);
  const open = hovered !== null || pinned !== null;
  const readout = useMemo(() => active.sub.readout, [active]);

  const hover = (id: string) => setHovered(id);
  const leave = () => setHovered(null);
  const select = (id: string) => {
    setPinned(id);
    setHovered(null);
    onSelect?.(id);
  };

  const objId = (id: string) => (id.startsWith("rama-") ? id : id);

  return (
    <div className="wpf" onMouseLeave={leave}>
      <div className="wpf-caption">
        <span>Figura única del componente agua · {OBJECTS.length} piezas · el agua es el elemento dinámico</span>
        <span>Pasa el cursor sobre una pieza para abrir su panel de información · clic para fijarlo</span>
      </div>

      <div className="wm-stage">
        <div className="wm-corners" aria-hidden="true">
          <span className="wm-corner" data-corner="fig">Fig 01</span>
          <span className="wm-corner" data-corner="title">Ciclo del agua · CAR</span>
          <span className="wm-corner" data-corner="hint">Pasa el cursor · agua en movimiento</span>
          <span className="wm-corner" data-corner="readout">{readout}</span>
        </div>

        <svg className="wm-svg" viewBox="120 120 1380 880" role="img" aria-label="Figura dinámica única del proceso del agua">
          <IsoPlane x={-12} y={-12} z={-6} w={300} d={182} cls="wm-ground" />

          <g className="wm-pipes">
            {PIPES.map((p, i) => <IsoPipe key={`p${i}`} {...p} />)}
          </g>

          {OBJECTS.map((o, i) => {
            const id = objId(o.id);
            const known = nodeById.has(id) || id.startsWith("rama-");
            const isActive = activeId === id || (id === "rama-barranco-casetas" && activeId === "evacuacion-barranco-casetas") || (id === "rama-rio-ebro" && activeId === "evacuacion-rio-ebro");
            return (
              <g
                key={`${o.id}-${i}`}
                className={`wm-part ${isActive ? "active" : ""}`}
                onMouseEnter={() => known && hover(id.startsWith("rama-") ? (id === "rama-barranco-casetas" ? "evacuacion-barranco-casetas" : "evacuacion-rio-ebro") : id)}
                onClick={() => known && select(id.startsWith("rama-") ? (id === "rama-barranco-casetas" ? "evacuacion-barranco-casetas" : "evacuacion-rio-ebro") : id)}
                role="button"
                tabIndex={0}
                aria-label={nodeById.get(id.startsWith("rama-") ? (id === "rama-barranco-casetas" ? "evacuacion-barranco-casetas" : "evacuacion-rio-ebro") : id)?.sub.title ?? o.kind}
              >
                {renderObj(o)}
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
            <IsoWheel x={128} y={109} z={12} r={4} lit />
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
