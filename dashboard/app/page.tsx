"use client";

import React from "react";
import Cards from "./components/Cards";
import Scene from "./components/Scene";
import Timeline from "./components/Timeline";
import dataset from "./data/dataset.json";

export default function Home() {
  const docs = dataset.documentos.map((d) => d);
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-5">
        <p className="text-[11px] uppercase tracking-widest text-teal-400">
          Observatorio independiente · estudio en curso
        </p>
        <h1 className="mt-1 text-2xl font-bold">
          Centro de datos CAR — La Cartuja Baja, Zaragoza
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-400">
          Visualización interactiva de los impactos del macrocentro de datos de
          Amazon Data Services Spain, S.L. Datos extraídos de la Resolución Inaga
          10/07/2026 (exp. 500301/02/2024/12133) y contrastados con fuentes públicas.
          Cada cifra indica su origen: <span className="rounded bg-teal-500/15 px-1 text-teal-300">reportado</span>,{" "}
          <span className="rounded bg-amber-500/15 px-1 text-amber-300">modelado</span> o{" "}
          <span className="rounded bg-purple-500/15 px-1 text-purple-300">pendiente</span>.
        </p>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-4 p-6 lg:h-[calc(100vh-160px)] lg:grid-cols-[minmax(360px,440px)_1fr]">
        <div className="flex flex-col gap-4 overflow-y-auto pr-1">
          <section>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Tarjetas comparativas
            </h2>
            <Cards />
          </section>
          <Timeline />
          <section className="rounded-lg border border-slate-700/80 bg-slate-900 p-4 text-[11px] text-slate-400">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Documentación fuente
            </h2>
            <ul className="space-y-1">
              {docs.map((d) => (
                <li key={d.id}>
                  <span className="text-slate-200">{d.alias}</span> — {d.paginas} págs,{" "}
                  {d.fecha_doc}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="h-[70vh] min-h-[420px] overflow-hidden rounded-lg border border-slate-700/80">
          <Scene />
        </div>
      </div>

      <footer className="border-t border-slate-800 px-6 py-4 text-[11px] text-slate-500">
        Estudio independiente basado en datos públicos. No afiliado a Amazon/AWS.
        Volúmenes 3D esquemáticos: la disposición interna de edificios es inferida
        del número de edificios declarado (la AAI no incluye planos).
      </footer>
    </main>
  );
}
