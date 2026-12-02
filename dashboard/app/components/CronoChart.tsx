"use client";

import React, { useEffect, useMemo, useState } from "react";
import dataset from "../data/dataset.json";

type Fase = { id: string; fecha: string; tipo: string; hito_es: string; fuente: string };

const SHORT: Record<string, string> = {
  diga: "DIGA",
  piga: "PIGA",
  informe: "Informe",
  agua: "Agua (CHE/Inaga)",
  aai: "AAI · DIA",
  obras: "Obras",
  suelo: "Suelo",
};

/** Gráfico de cronología: eje temporal 2024–2036 con hitos como puntos etiquetados. */
export default function CronoChart() {
  const fases = dataset.fases as unknown as Fase[];
  const W = 640;
  const H = 190;
  const PAD_L = 34;
  const PAD_R = 12;
  const years = Array.from({ length: 13 }, (_, i) => 2024 + i);

  const x = (year: number) =>
    PAD_L + ((year - 2024) / 12) * (W - PAD_L - PAD_R);

  // posiciones: hitos con fecha compuesta (2027-2031) van al año inicial
  const events = fases
    .map((f) => ({ ...f, y0: parseInt(f.fecha.slice(0, 4), 10) }))
    .filter((e) => !Number.isNaN(e.y0));

  // apilado en 2 filas para no solapar etiquetas
  const rows: Record<string, number> = {};
  const placed = events.map((e) => {
    const key = String(e.y0);
    rows[key] = (rows[key] ?? 0) + 1;
    const slot = rows[key] % 2;
    return { ...e, slot };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
      {years.map((y) => (
        <g key={y}>
          <line x1={x(y)} y1={16} x2={x(y)} y2={H - 26} stroke="#1e293b" strokeWidth={1} />
          <text x={x(y)} y={H - 10} fill="#64748b" fontSize={10} textAnchor="middle">
            {`’${String(y).slice(2)}`}
          </text>
        </g>
      ))}
      {placed.map((e, i) => {
        const cx = x(e.y0);
        const cy = e.slot === 0 ? 58 : 106;
        const color = e.tipo === "obras" ? "#f59e0b" : e.tipo === "aai" ? "#14b8a6" : "#7dd3fc";
        return (
          <g key={e.id}>
            <line x1={cx} y1={cy} x2={cx} y2={cy < 82 ? cy + 14 : cy - 14} stroke="#334155" strokeWidth={0.8} />
            <circle cx={cx} cy={cy} r={4.4} fill={color} stroke="#0f172a" strokeWidth={1} />
            <text
              x={cx + 6}
              y={cy + (e.slot === 0 ? -4 : 12)}
              fill="#cbd5e1"
              fontSize={9.5}
            >
              {SHORT[e.tipo] ?? e.tipo}: {e.hito_es.length > 34 ? `${e.hito_es.slice(0, 33)}…` : e.hito_es}
            </text>
            <text x={cx} y={cy - 10} fill={color} fontSize={9} textAnchor="middle">
              {e.fecha.length > 4 ? e.fecha : ""}
            </text>
          </g>
        );
      })}
      <g>
        <circle cx={PAD_L + 4} cy={142} r={4} fill="#14b8a6" />
        <text x={PAD_L + 13} y={145} fill="#94a3b8" fontSize={9}>Autorización ambiental</text>
        <circle cx={PAD_L + 130} cy={142} r={4} fill="#f59e0b" />
        <text x={PAD_L + 139} y={145} fill="#94a3b8" fontSize={9}>Fases de obra (2027–2031 · 2031–2036)</text>
      </g>
    </svg>
  );
}
