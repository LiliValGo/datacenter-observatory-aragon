"use client";

import React, { useEffect, useMemo, useState } from "react";
import Scene from "./components/Scene";
import CronoChart from "./components/CronoChart";
import campos from "./data/campos.json";

const geo = campos as unknown as {
  center: [number, number];
  buildings: { nombre: string; polygon: number[][]; altura_m: number; area_m2: number; tipo: string }[];
  subestaciones: { nombre: string; polygon: number[][]; altura_m: number; area_m2: number }[];
};

type Card = {
  id: string;
  titulo: string;
  a: { label: string; valor: string; num: number };
  b: { label: string; valor: string; num: number };
  pct: number;
  badge: "reported" | "modeled" | "pending";
  nota: string;
};
const cards = (datasetTarjetas: unknown) =>
  (datasetTarjetas as { comparativas: Card[] }).comparativas;

import dataset from "./data/dataset.json";
const CARDS = cards(dataset.tarjetas);

type Chapter = {
  id: number;
  title: string;
  subtitle: string;
  story: string;
  view: { center: [number, number]; zoom: number; pitch: number; bearing: number };
  mapState: { ambient: boolean; buildings: boolean; labels: boolean; pv: boolean };
  content?: "buildings" | "energia" | "agua" | "crono";
  extraNote?: string;
};

const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "El lugar",
    subtitle: "Dónde se inserta el proyecto",
    story:
      "La parcela CAR (Pol. 72, Parc. 4, Acampo Arpal) ocupa 167.035 m² junto al polígono Empresarium, a 5,9 km al sureste del centro de Zaragoza. El entorno actual son agrosistemas con pivots de riego y estepas yesosas — exactamente el suelo que consumiría el campus.",
    view: { center: [-0.8034, 41.5706], zoom: 13.1, pitch: 34, bearing: -18 },
    mapState: { ambient: false, buildings: false, labels: true, pv: false },
  },
  {
    id: 2,
    title: "El campus CAR (ZAZ102)",
    subtitle: "Los 11 volúmenes proyectados",
    story:
      "7 edificios de datos en una planta, 2 archivos, 1 control, planta de tratamiento de agua, 2 subestaciones y 2 reservorios — 210 trabajadores en 3 turnos, 24×365. Toca cualquier volumen para ver su función y superficie aproximada.",
    view: { center: [-0.8034, 41.5706], zoom: 15.6, pitch: 56, bearing: -18 },
    mapState: { ambient: false, buildings: true, labels: false, pv: true },
    content: "buildings",
  },
  {
    id: 3,
    title: "Energía",
    subtitle: "El tamaño de la carga eléctrica",
    story:
      "El consumo eléctrico autorizado es 3.279,97 GWh/año — cerca de un tercio de toda la demanda eléctrica de Aragón. La FV flotante de autoconsumo cubre menos del 1% de esa cifra.",
    view: { center: [-0.8034, 41.5706], zoom: 15.2, pitch: 48, bearing: -30 },
    mapState: { ambient: false, buildings: true, labels: false, pv: true },
    content: "energia",
  },
  {
    id: 4,
    title: "Agua",
    subtitle: "Canal Imperial y balsa de regulación",
    story:
      "Dos tomas: 5.311 m³/año domésticos (máx 4,3 l/s) y 204.697 m³/año industriales (máx 11,5 l/s) desde la red que nutre el Canal Imperial, con una balsa de regulación de 190.297 m³. La toma anual supera la capacidad de la balsa — por eso la concesión está en trámite.",
    view: { center: [-0.8095, 41.5775], zoom: 15.0, pitch: 50, bearing: -42 },
    mapState: { ambient: false, buildings: true, labels: true, pv: false },
    content: "agua",
  },
  {
    id: 5,
    title: "Biodiversidad",
    subtitle: "Estepas, alondra ricotí y Red Natura",
    story:
      "Sobre la parcela hay Hábitat prioritario 1520* (estepas yesosas) que exige reposición 1:1, y el emplazamiento roza el área del futuro Plan de Conservación de la alondra ricotí —en peligro de extinción en Aragón—. El LIC más próximo está a 3.439 m.",
    view: { center: [-0.8034, 41.5706], zoom: 14.4, pitch: 44, bearing: -18 },
    mapState: { ambient: true, buildings: true, labels: true, pv: false },
    content: undefined,
    extraNote:
      "Con las capas ambientales activas el campus sigue visible: las capas están debajo de los volúmenes y con transparencia alta.",
  },
  {
    id: 6,
    title: "Cronología",
    subtitle: "De la DIGA 2024 a la obra de 2036",
    story:
      "Del acuerdo de inversión (mayo 2024) a la AAI firmada el 10/07/2026 y publicada en el BOA nº 143. Las obras se extenden hasta 2036 según los reportes de prensa.",
    view: { center: [-0.8034, 41.5706], zoom: 13.6, pitch: 38, bearing: 0 },
    mapState: { ambient: false, buildings: false, labels: true, pv: false },
    content: "crono",
  },
];

const BADGE: Record<Card["badge"], { text: string; className: string }> = {
  reported: { text: "reportado", className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40" },
  modeled: { text: "modelado", className: "bg-amber-500/15 text-amber-300 border-amber-500/40" },
  pending: { text: "pendiente", className: "bg-violet-500/15 text-violet-300 border-violet-500/40" },
};

function CompCard({ card }: { card: Card }) {
  const max = Math.max(card.a.num, card.b.num);
  const badge = BADGE[card.badge];
  return (
    <div className="rounded-lg border border-slate-700/70 bg-slate-900/80 p-3">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[12px] font-semibold text-slate-100">{card.titulo}</span>
        <span className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9px] uppercase tracking-wider ${badge.className}`}>
          {badge.text}
        </span>
      </div>
      {[
        { r: card.a, cls: "from-emerald-500 to-cyan-400" },
        { r: card.b, cls: "from-slate-500 to-slate-400" },
      ].map(({ r, cls }) => (
        <div key={r.label} className="mt-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[10.5px] text-slate-400">{r.label}</span>
            <span className="text-[12.5px] font-semibold tabular-nums text-slate-100">{r.valor}</span>
          </div>
          <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
            <div className={`h-full rounded-full bg-gradient-to-r ${cls}`} style={{ width: `${Math.max((r.num / max) * 100, 2)}%` }} />
          </div>
        </div>
      ))}
      <div className="mt-2 flex items-baseline justify-between border-t border-slate-800 pt-1.5">
        <span className="text-[10.5px] text-emerald-200/80">equivale al {card.pct}% de {card.b.label.toLowerCase()}</span>
        <span className="text-lg font-bold tabular-nums text-emerald-300">{card.pct}%</span>
      </div>
    </div>
  );
}

function BuildingTable() {
  const tables = useMemo(() => {
    const rows = geo.buildings.map((b) => ({
      n: b.nombre,
      tipo: b.tipo === "data" ? "datos" : "auxiliar",
      area: b.area_m2,
      alt: b.altura_m,
    }));
    const subs = geo.subestaciones.map((s) => ({
      n: s.nombre,
      tipo: "subestación",
      area: s.area_m2,
      alt: s.altura_m,
    }));
    return [...rows, ...subs];
  }, []);

  return (
    <div className="rounded-lg border border-slate-700/70 bg-slate-900/80 p-3">
      <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-widest text-slate-400">
        Los volúmenes del campus (medidas aproximadas)
      </p>
      <table className="w-full text-[10.5px]">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="pb-1 font-medium">Volumen</th>
            <th className="pb-1 font-medium">Función</th>
            <th className="pb-1 text-right font-medium">Planta</th>
            <th className="pb-1 text-right font-medium">Altura ref.</th>
          </tr>
        </thead>
        <tbody className="text-slate-300">
          {tables.map((r) => (
            <tr key={r.n} className="border-t border-slate-800">
              <td className="py-0.5 font-medium text-slate-100">{r.n}</td>
              <td className="py-0.5">{r.tipo}</td>
              <td className="py-0.5 text-right tabular-nums">{r.area.toLocaleString("es-ES")} m²</td>
              <td className="py-0.5 text-right tabular-nums">{r.alt} m</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1.5 text-[9.5px] leading-snug text-slate-500">
        Superficies calculadas de la volumetría esquemática (la AAI no publica medidas por edificio).
        Alturas: valor de referencia de las chimeneas (15 m).
      </p>
    </div>
  );
}

export default function Story() {
  const [idx, setIdx] = useState(0);
  const chapter = CHAPTERS[idx];

  const next = () => setIdx((v) => Math.min(v + 1, CHAPTERS.length - 1));
  const prev = () => setIdx((v) => Math.max(v - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Scene chapter={{ ...chapter, id: chapter.id, title: chapter.title }} />

      {/* cabecera mínima */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-3.5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-teal-400">
            Observatorio independiente
          </p>
          <h1 className="text-[15px] font-semibold leading-tight">
            Centro de datos CAR — La Cartuja Baja, Zaragoza
          </h1>
        </div>
        <div className="rounded-md border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 text-right text-[10px] leading-tight text-slate-400 backdrop-blur">
          <span className="text-slate-200">Resolución Inaga 10/07/2026</span>
          <br />
          exp. 500301/02/2024/12133 · BOA nº 143
        </div>
      </header>

      {/* tarjeta - capítulo */}
      <aside className="absolute right-6 top-[92px] z-20 w-[380px] max-h-[calc(100vh-190px)] space-y-3 overflow-y-auto rounded-xl border border-slate-700/70 bg-slate-950/88 p-4 shadow-2xl backdrop-blur">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-slate-500">
            Capítulo {chapter.id} de {CHAPTERS.length}
          </p>
          <h2 className="mt-0.5 text-lg font-bold leading-snug">{chapter.title}</h2>
          <p className="text-[11px] text-teal-300/90">{chapter.subtitle}</p>
        </div>
        <p className="text-[12.5px] leading-relaxed text-slate-300">{chapter.story}</p>

        {chapter.content === "buildings" && <BuildingTable />}
        {chapter.content === "energia" && (
          <div className="space-y-2.5">
            {CARDS.filter((c) => ["card_red", "card_solar"].includes(c.id)).map((c) => (
              <CompCard key={c.id} card={c} />
            ))}
          </div>
        )}
        {chapter.content === "agua" && (
          <div className="space-y-2.5">
            {CARDS.filter((c) => ["card_canal", "card_balsa"].includes(c.id)).map((c) => (
              <CompCard key={c.id} card={c} />
            ))}
          </div>
        )}
        {chapter.content === "crono" && (
          <div className="rounded-lg border border-slate-700/70 bg-slate-900/80 p-2">
            <CronoChart />
          </div>
        )}
        {"extraNote" in chapter && chapter.extraNote ? (
          <p className="text-[10.5px] leading-snug text-lime-300/70">{String(chapter.extraNote)}</p>
        ) : null}

        <p className="border-t border-slate-800 pt-2 text-[9.5px] leading-snug text-slate-500">
          Fuentes: DOC-A (Resolución Inaga, 84 págs) · DOC-B (Orden PIGA, 200 págs) · REE/CHE/EEA.
          Cada cifra mantiene su badge de procedencia.
        </p>
      </aside>

      {/* navegación de capítulos */}
      <nav className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-slate-700/70 bg-slate-950/85 px-4 py-2 shadow-2xl backdrop-blur">
        <button
          onClick={prev}
          disabled={idx === 0}
          className="rounded-full px-2.5 py-1 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-30"
          aria-label="Capítulo anterior"
        >
          ‹
        </button>
        <div className="flex items-center gap-1.5">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setIdx(i)}
              aria-label={c.title}
              className={`h-2 rounded-full transition-all ${
                i === idx ? "w-6 bg-teal-400" : "w-2 bg-slate-600 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
        <span className="min-w-[150px] text-center text-[11px] font-medium text-slate-200">
          {chapter.id}. {chapter.title}
        </span>
        <button
          onClick={next}
          disabled={idx === CHAPTERS.length - 1}
          className="rounded-full px-2.5 py-1 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-30"
          aria-label="Capítulo siguiente"
        >
          ›
        </button>
      </nav>

      {/* pie: disclaimers breves */}
      <footer className="absolute bottom-1.5 left-4 z-10 text-[9.5px] text-slate-600">
        Estudio independiente con datos públicos · no afiliado a Amazon/AWS · volúmenes esquemáticos
      </footer>
    </main>
  );
}
