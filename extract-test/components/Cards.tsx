"use client";

import React from "react";
import dataset from "../data/dataset.json";

type Card = {
  id: string;
  titulo: string;
  a: { label: string; valor: string; num: number };
  b: { label: string; valor: string; num: number };
  pct: number;
  badge: "reported" | "modeled" | "pending";
  nota: string;
};

const BADGE_STYLE: Record<Card["badge"], { text: string; className: string }> = {
  reported: { text: "reportado", className: "bg-teal-500/15 text-teal-300 border-teal-500/40" },
  modeled: { text: "modelado", className: "bg-amber-500/15 text-amber-300 border-amber-500/40" },
  pending: { text: "pendiente de fuente oficial", className: "bg-purple-500/15 text-purple-300 border-purple-500/40" },
};

function CardItem({ card }: { card: Card }) {
  const max = Math.max(card.a.num, card.b.num);
  const wA = Math.max((card.a.num / max) * 100, 1);
  const wB = Math.max((card.b.num / max) * 100, 1);
  const badge = BADGE_STYLE[card.badge];

  return (
    <article className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 backdrop-blur">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-100">{card.titulo}</h3>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wide ${badge.className}`}>
          {badge.text}
        </span>
      </header>

      <div className="space-y-2">
        <div>
          <div className="mb-1 flex justify-between text-[11px] text-slate-300">
            <span>{card.a.label}</span>
            <span className="font-medium text-slate-100">{card.a.valor}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-slate-800">
            <div className="h-full rounded bg-gradient-to-r from-teal-500 to-cyan-400" style={{ width: `${wA}%` }} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-[11px] text-slate-300">
            <span>{card.b.label}</span>
            <span className="font-medium text-slate-100">{card.b.valor}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-slate-800">
            <div className="h-full rounded bg-gradient-to-r from-slate-500 to-slate-400" style={{ width: `${wB}%` }} />
          </div>
        </div>
      </div>

      <p className="mt-3 text-xl font-bold text-teal-300 tabular-nums">{card.pct}%</p>
      <p className="mt-1 text-[10px] leading-snug text-slate-400">{card.nota}</p>
    </article>
  );
}

export default function Cards() {
  const cards = (dataset.tarjetas as unknown as { comparativas: Card[] }).comparativas;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {cards.map((c) => (
        <CardItem key={c.id} card={c} />
      ))}
    </div>
  );
}
