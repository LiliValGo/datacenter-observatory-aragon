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

const BADGE: Record<Card["badge"], { text: string; className: string }> = {
  reported: { text: "reportado", className: "bg-teal-500/15 text-teal-300 border-teal-500/40" },
  modeled: { text: "modelado", className: "bg-amber-500/15 text-amber-300 border-amber-500/40" },
  pending: { text: "pendiente", className: "bg-purple-500/15 text-purple-300 border-purple-500/40" },
};

function Row({
  label,
  value,
  widthPct,
  colorClass,
}: {
  label: string;
  value: string;
  widthPct: number;
  colorClass: string;
}) {
  return (
    <div className="py-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[11px] leading-tight text-slate-400">{label}</span>
        <span className="whitespace-nowrap text-sm font-semibold tabular-nums text-slate-100">
          {value}
        </span>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${Math.max(widthPct, 2)}%` }} />
      </div>
    </div>
  );
}

function CardItem({ card }: { card: Card }) {
  const max = Math.max(card.a.num, card.b.num);
  const badge = BADGE[card.badge];

  return (
    <article className="rounded-lg border border-slate-700/80 bg-slate-900 p-3.5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13px] font-semibold leading-snug text-slate-100">{card.titulo}</h3>
        <span
          className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider ${badge.className}`}
        >
          {badge.text}
        </span>
      </div>

      <div className="mt-1 divide-y divide-slate-800">
        <Row
          label={card.a.label}
          value={card.a.valor}
          widthPct={(card.a.num / max) * 100}
          colorClass="bg-gradient-to-r from-teal-500 to-cyan-400"
        />
        <Row
          label={card.b.label}
          value={card.b.valor}
          widthPct={(card.b.num / max) * 100}
          colorClass="bg-gradient-to-r from-slate-500 to-slate-400"
        />
      </div>

      <div className="mt-2 border-t border-slate-800 pt-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] leading-tight text-teal-200/80">
            Equivale al {card.pct}% de <span className="font-medium text-teal-200">{card.b.label.toLowerCase()}</span>
          </span>
          <span className="text-xl font-bold tabular-nums text-teal-300">{card.pct}%</span>
        </div>
      </div>

      <p className="mt-1.5 text-[10px] leading-snug text-slate-500">{card.nota}</p>
    </article>
  );
}

export default function Cards() {
  const cards = (dataset.tarjetas as unknown as { comparativas: Card[] }).comparativas;
  return (
    <div className="grid grid-cols-1 gap-3">
      {cards.map((c) => <CardItem key={c.id} card={c} />)}
    </div>
  );
}
