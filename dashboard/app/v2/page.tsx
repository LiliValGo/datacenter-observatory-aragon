"use client";

import React, { useState } from "react";
import { Mutex } from "anatomy-figures";

/* V2 — esqueleto del nuevo dashboard: capítulos → subcapítulos (acordeón),
   figura anatomy a pantalla del panel, convenciones globales en el header. */

type Sub = {
  id: string;
  title: string;
  intro: string;          // párrafo PROPIO de cada subcapítulo
  fig?: React.ReactNode;  // figura anatomy
  data: { k: string; v: string; src: "aai" | "est" }[];
  pros: string[];
  cons: string[];
};

const SUBS_AGUA: Sub[] = [
  {
    id: "fuentes",
    title: "De dónde sale el agua",
    intro:
      "El campus toma agua de cuatro orígenes distintos: el Canal Imperial de Aragón como fuente principal de refrigeración, la red municipal de Zaragoza como respaldo, la lluvia recogida en la propia parcela y una toma potable pequeña para las personas. La combinación de fuentes es la primera decisión de diseño hídrico del proyecto: reparte el riesgo entre un canal histórico, una red urbana y el clima.",
    data: [
      { k: "Canal Imperial (principal)", v: "204.697 m³/año · máx 23,6 l/s", src: "aai" },
      { k: "Red Zaragoza (reserva)", v: "máx 11,5 l/s", src: "aai" },
      { k: "Lluvia aprovechada", v: "137.290 m³/año", src: "aai" },
      { k: "Toma potable (personas)", v: "5.310 m³/año", src: "aai" },
    ],
    pros: ["Válvulas limitadoras: la AAI garantiza presión a los vecinos."],
    cons: ["La toma se concentra en junio-agosto, el tramo de mayor estrés agrícola."],
  },
  {
    id: "tratamiento",
    title: "La depuradora de tres pasos",
    intro:
      "El agua del canal lleva tierra y sales. Antes de entrar en las máquinas pasa por una planta propia con tres etapas en cascada — clarificación, ultrafiltración y ósmosis inversa — que la convierte en agua de calidad industrial. Cada etapa tiene sus tanques y su consumo químico anual documentado.",
    data: [
      { k: "Paso 1 · Clarificación", v: "2 tanques · 1.046 m³", src: "aai" },
      { k: "Paso 2 · Ultrafiltración", v: "2 tanques · 1.510 m³", src: "aai" },
      { k: "Paso 3 · Ósmosis inversa", v: "5 tanques · 11.555 m³", src: "aai" },
      { k: "Química anual", v: "~15 t (bisulfito, antical, cloro)", src: "aai" },
    ],
    pros: ["Permite usar agua de riego en lugar de agua potable."],
    cons: ["Genera salmuera (rechazo salino) que hay que desechar."],
  },
];

const SUBS_ENERGIA: Sub[] = [
  {
    id: "red",
    title: "La carga que reordena Aragón",
    intro:
      "El consumo autorizado del campus — 3.279,97 GWh al año — equivale a cerca de un tercio de toda la demanda eléctrica de Aragón. Esa magnitud convierte al campus en el mayor consumidor individual de la comunidad y obliga a repensar refuerzos de red, subestaciones y planificación energética regional.",
    data: [
      { k: "Consumo autorizado", v: "3.279,97 GWh/año", src: "aai" },
      { k: "≈ de la demanda de Aragón", v: "30,8% (2025)", src: "est" },
      { k: "Hogares equivalentes", v: "~937.000 hogares (est.)", src: "est" },
    ],
    pros: ["Refuerzo de malla eléctrica y nuevas subestaciones."],
    cons: ["Mayor consumidor individual de la comunidad."],
  },
  {
    id: "carbono",
    title: "La huella de carbono y el compromiso 2030",
    intro:
      "El propio expediente cuantifica la huella con la calculadora del MITECO: 1.842.326 tCO₂e/año hoy (alcance 1+2, con el mix eléctrico más conservador). Con el compromiso de energía 100% renovable en 2030 — condición 1.8 de la AAI — la huella bajaría a 526.574 tCO₂e, un 4% de las emisiones de Aragón. La distancia entre ambas cifras es el corazón del debate ambiental.",
    data: [
      { k: "Huella actual (alc. 1+2)", v: "1.842.326 tCO₂e/año", src: "aai" },
      { k: "Huella con renovable 2030", v: "526.574 tCO₂e/año (−71%)", src: "aai" },
      { k: "Peso en Aragón", v: "4% de las emisiones de la CCAA", src: "aai" },
    ],
    pros: ["Compromiso 100% renovable en 2030 (cond. 1.8)."],
    cons: ["Hoy emite ~el doble que toda Aragón según el propio estudio."],
  },
];

const CHAPTERS = [
  { id: "edificios", tab: "Edificios", color: "#38bdf8", subs: [] as Sub[] },
  { id: "agua", tab: "Agua", color: "#38bdf8", subs: SUBS_AGUA },
  { id: "energia", tab: "Energía", color: "#f59e0b", subs: SUBS_ENERGIA },
  { id: "biodiversidad", tab: "Biodiversidad", color: "#84cc16", subs: [] as Sub[] },
  { id: "socio", tab: "Socioeconómico", color: "#a78bfa", subs: [] as Sub[] },
];

export default function V2() {
  const [chapIdx, setChapIdx] = useState(1);
  const [subIdx, setSubIdx] = useState(0);
  const ch = CHAPTERS[chapIdx];
  const sub = ch.subs?.[subIdx];

  return (
    <main className="min-h-screen bg-[#0a0e13] text-slate-100">
      {/* cabecera con jerarquía clara: título grande + convenciones a la derecha */}
      <header className="border-b border-slate-800 bg-[#0a0e13]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-4 px-8 pt-6 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-400">Observatorio independiente</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">Centro de datos CAR — Zaragoza</h1>
            <p className="mt-1 text-sm text-slate-400">
              Resolución Inaga 10/07/2026 · exp. 500301/02/2024/12133
            </p>
          </div>
          {/* CONVENCIONES: forma → significado */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Convenciones</p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-sm border border-slate-500 bg-slate-800" /> Edificio / volumen construido</li>
              <li className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-full border border-sky-500/70 bg-sky-500/20" /> Agua (depósito, cauce, red)</li>
              <li className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-sm border border-amber-500/70 bg-amber-500/25" /> Energía (red, FV, generadores)</li>
              <li className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded-sm border border-lime-500/70 bg-lime-500/20" /> Biodiversidad / hábitat</li>
              <li className="flex items-center gap-2"><span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-1 text-[9px] text-emerald-300">AAI</span> dato oficial · <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1 text-[9px] text-amber-300">est.</span> estimado</li>
            </ul>
          </div>
        </div>
        {/* pestañas de capítulos (más grandes, no apiladas con el título) */}
        <nav className="mx-auto flex max-w-[1500px] gap-2 overflow-x-auto px-8 pb-3" role="tablist">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={i === chapIdx}
              onClick={() => { setChapIdx(i); setSubIdx(0); }}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${
                i === chapIdx ? "bg-slate-800 text-white ring-1 ring-slate-600" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c.color }} />
              {c.tab}
            </button>
          ))}
        </nav>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-8 px-8 py-8 lg:grid-cols-[300px_minmax(0,1fr)_440px]">
        {/* índice de subcapítulos del capítulo */}
        <aside className="order-2 lg:order-1">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Subcapítulos · {ch.tab}
          </p>
          <ol className="space-y-2">
            {(ch.subs ?? []).map((s, i) => (
              <li key={s.id}>
                <button
                  onClick={() => setSubIdx(i)}
                  className={`w-full rounded-lg border px-4 py-3 text-left text-[13.5px] font-medium leading-snug transition ${
                    i === subIdx && sub
                      ? "border-slate-600 bg-slate-800 text-white"
                      : "border-slate-800/70 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <span className="mr-2 text-slate-500">0{i + 1}</span> {s.title}
                </button>
              </li>
            ))}
            {!sub && <li className="rounded-lg border border-dashed border-slate-800 p-4 text-xs text-slate-500">Subcapítulos en construcción.</li>}
          </ol>
        </aside>

        {/* figura — grande, protagonista */}
        <section className="order-1 flex min-h-[560px] items-center justify-center rounded-2xl border border-slate-800 bg-[#0d1117] p-6 lg:order-2 lg:min-h-[680px]">
          {sub ? (
            <div className="flex w-full max-w-[820px] flex-col items-center [&_*]:max-w-full [&_svg]:h-auto [&_svg]:w-full">
              {sub.fig ?? <Mutex />}
            </div>
          ) : (
            <p className="text-slate-500">Figura en construcción para «{ch.tab}».</p>
          )}
        </section>

        {/* contenido del subcapítulo */}
        {sub && (
          <aside className="order-3 space-y-6">
            <header>
              <h2 className="text-2xl font-bold leading-snug">{sub.title}</h2>
            </header>
            <p className="text-[15px] leading-relaxed text-slate-300">{sub.intro}</p>
            <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <dl className="divide-y divide-slate-800/70">
                {sub.data.map((d) => (
                  <div key={d.k} className="flex items-start justify-between gap-4 py-2.5">
                    <dt className="text-[13px] text-slate-400">{d.k}</dt>
                    <dd className="flex shrink-0 items-center gap-2">
                      <span className="text-right text-[14px] font-semibold text-slate-100">{d.v}</span>
                      <span className={`rounded border px-1.5 py-0.5 text-[9px] font-bold ${d.src === "aai" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-amber-500/40 bg-amber-500/10 text-amber-300"}`}>
                        {d.src === "aai" ? "AAI" : "EST."}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="grid gap-5">
              <div>
                <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-rose-300"><span className="h-2 w-2 rounded-full bg-rose-400" /> Impactos negativos</p>
                <ul className="space-y-2">{sub.cons.map((c, i) => <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-slate-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-400/70" />{c}</li>)}</ul>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Impactos positivos</p>
                <ul className="space-y-2">{sub.pros.map((c, i) => <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-slate-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />{c}</li>)}</ul>
              </div>
            </section>
          </aside>
        )}
      </div>
    </main>
  );
}
