"use client";

import React, { useMemo, useState } from "react";
import dataset from "../data/dataset.json";

type Fase = { id: string; fecha: string; tipo: string; hito_es: string; fuente: string };

export default function Timeline() {
  const fases = dataset.fases as unknown as Fase[];
  const years = useMemo(() => {
    const set = new Set<number>();
    for (const f of fases) {
      const start = parseInt(f.fecha.slice(0, 4), 10);
      if (!Number.isNaN(start)) {
        set.add(start);
        if (f.fecha.length > 4) {
          const end = parseInt(f.fecha.slice(5, 9), 10);
          const last = Number.isNaN(end) ? start : end;
          for (let yy = start + 1; yy <= Math.min(last, 2036); yy++) set.add(yy);
        }
      }
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [fases]);

  const [year, setYear] = useState(2026);

  const activos = fases.filter((f) => {
    const start = parseInt(f.fecha.slice(0, 4), 10);
    const endMaybe = parseInt(f.fecha.slice(5, 9), 10);
    const end = Number.isNaN(endMaybe) || !(f.fecha[4] === "-") ? start : endMaybe;
    return start <= year && year <= end;
  });

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-100">Cronología — hitos administrativos y de obra</h3>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-sm font-bold tabular-nums text-teal-300">{year}</span>
      </header>
      <input
        type="range"
        min={years[0]}
        max={years[years.length - 1]}
        value={year}
        onChange={(e) => setYear(parseInt(e.target.value, 10))}
        className="mt-2 w-full accent-teal-400"
        aria-label="Año de la cronología"
      />
      <ul className="mt-2 grid gap-1 text-[11px] text-slate-300 sm:grid-cols-2">
        {activos.map((f) => (
          <li key={f.id} className="flex items-start gap-2">
            <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
            <span>
              <span className="text-slate-400">{f.fecha}</span> — {f.hito_es}
              {f.fuente === "prensa" && (
                <em className="ml-1 text-amber-400/80">(reportado por prensa; confirmar)</em>
              )}
            </span>
          </li>
        ))}
        {activos.length === 0 && <li className="text-slate-500">Sin hitos registrados ese año.</li>}
      </ul>
    </section>
  );
}
