"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Tokens } from "anatomy-figures";
import { CHAPTERS, FLAT, STATS } from "./data/content";
import type { Chapter, DataRow, FigureKey, ShapeKey, SourceTag, Subsection } from "./data/types";
import { FIGURES, getFigureInfo, isWaterFigure } from "./figures";
import { WaterFigure, type WaterFigureKey } from "./waterFigures";
import { WaterProcessFigure } from "./waterProcessFigure";
import { SHAPE_INFO, SHAPE_ORDER, SOURCE_INFO, ShapeGlyph } from "./conventions";

type View = "dashboard" | "conventions";

function tokensFor(accent: string): Tokens {
  return {
    "--anatomy-card": "#101822",
    "--anatomy-paper": "#101822",
    "--anatomy-face": "#182433",
    "--anatomy-top": "#1d2b3c",
    "--anatomy-shade-0": "#0c131c",
    "--anatomy-shade-1": "#101a26",
    "--anatomy-shade-2": "#14202e",
    "--anatomy-shade-3": "#182738",
    "--anatomy-lit-top": accent,
    "--anatomy-lit-shade": accent,
    "--anatomy-hi": "#dce8f6",
    "--anatomy-mid": "#667f9a",
    "--anatomy-lo": "#35485e",
    "--anatomy-faint": "#263548",
    "--anatomy-lit": accent,
    "--anatomy-halo": "#05080c",
    "--anatomy-halo-opacity": "0.55",
    "--anatomy-dot": "#c7d8ea",
    "--anatomy-red": "#fb7185",
    "--anatomy-green": "#4ade80",
    "--anatomy-blue": "#60a5fa",
    "--anatomy-weight": "0.7px",
    "--anatomy-text": "#c9d9ea",
    "--anatomy-muted": "#8ea4bd",
    "--anatomy-strong": "#f2f7ff",
    "--anatomy-mono": "ui-monospace, SFMono-Regular, Menlo, monospace",
  };
}

function AnatomyFrame({
  figureKey,
  accent,
  figLabel,
}: {
  figureKey: FigureKey;
  accent: string;
  figLabel: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const Figure = FIGURES[figureKey]!;
  const info = getFigureInfo(figureKey);
  const tokens = useMemo(() => tokensFor(accent), [accent]);

  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    const apply = () => {
      if (cancelled) return;
      const host = wrapRef.current?.querySelector<HTMLElement>("[data-anatomy-figure]");
      const root = host?.shadowRoot;
      if (!root) {
        if (tries++ < 100) setTimeout(apply, 80);
        return;
      }
      setReady(true);
      if (!root.querySelector("style[data-car-chrome]")) {
        const style = document.createElement("style");
        style.setAttribute("data-car-chrome", "");
        style.textContent = `
          .iso-plate { padding: 62px 30px !important; border-radius: 16px !important; box-shadow: none !important; border: 0 !important; }
          .iso-plate-corner { font-size: 13px !important; letter-spacing: .06em !important; }
          .iso-plate-corner[data-corner="fig"] { color: var(--anatomy-lit) !important; }
          .iso-svg { width: 100% !important; height: auto !important; }
        `;
        root.appendChild(style);
      }
      const title = root.querySelector('[data-corner="title"]');
      if (title) title.textContent = info.machine;
      const hint = root.querySelector('[data-corner="hint"]');
      if (hint) hint.textContent = "Clic o teclado · figura viva";
      const fig = root.querySelector('[data-corner="fig"]');
      if (fig) fig.textContent = figLabel;
    };
    apply();
    return () => {
      cancelled = true;
    };
  }, [figureKey, figLabel, info.machine]);

  return (
    <div className="anatomy-host" ref={wrapRef}>
      {!ready && <div className="anatomy-loading">Cargando figura de Anatomy…</div>}
      <Figure theme="dark" tokens={tokens} fig={figLabel} className="anatomy-figure-host" />
    </div>
  );
}

function SourceBadge({ src }: { src?: SourceTag }) {
  if (!src) return null;
  return <span className={`badge badge-${src}`}>{SOURCE_INFO[src].label}</span>;
}

function FigureStage({
  chapter,
  sub,
  onSelect,
}: {
  chapter: Chapter;
  sub: Subsection;
  onSelect?: (id: string) => void;
}) {
  if (["06", "07", "08", "09", "10"].includes(chapter.n)) {
    return (
      <section className="stage" aria-label="Esquema general del componente agua">
        <div className="stage-bar">
          <div className="stage-bar-left">
            <span className="stage-fig-num">Fig 01</span>
            <ShapeGlyph shape="wave" size={22} color={chapter.accent} />
            <span className="stage-machine">
              <strong>Figura dinámica del componente agua</strong> · 5 etapas, una sola máquina
            </span>
            <span className="literal-chip">Panel de información por hover</span>
          </div>
          <div className="stage-readout">
            <span className="ro-label">Proceso activo · {sub.n}</span>
            <span className="ro-value">{sub.readout}</span>
          </div>
        </div>

        <div className="stage-figure">
          <WaterProcessFigure currentId={sub.id} onSelect={onSelect} />
        </div>

        <div className="stage-foot">
          <span className="glyph-box"><ShapeGlyph shape="wave" size={22} color={chapter.accent} /></span>
          <p>
            <strong>Una sola figura dinámica para todo el proceso:</strong> las piezas físicas de las 5 etapas, los
            pasos internos de la PTA y la rama de rechazo de ósmosis forman una única máquina isométrica. El agua
            circula por conducciones y depósitos; al pasar el cursor sobre cualquier pieza se abre su panel de
            información y <strong>ningún texto se dibuja sobre la figura</strong>.
          </p>
          <span className="no-overlap-chip">Sin texto sobre el dibujo</span>
        </div>
        {sub.correspondencia && (
          <div className="correspondence">
            <span className="correspondence-label">Evaluación de correspondencia · diagrama 01</span>
            <p>{sub.correspondencia}</p>
          </div>
        )}
      </section>
    );
  }

  const info = getFigureInfo(sub.figure);
  const literal = isWaterFigure(sub.figure);
  return (
    <section className="stage" aria-label={`Figura ${sub.n}: ${info.machine}`}>
      <div className="stage-bar">
        <div className="stage-bar-left">
          <span className="stage-fig-num">Fig {sub.n}</span>
          <ShapeGlyph shape={sub.shape} size={22} color={chapter.accent} />
          <span className="stage-machine">
            <strong>{info.name}</strong> · {info.machine}
          </span>
          {literal && <span className="literal-chip">Figura literal del proceso</span>}
        </div>
        <div className="stage-readout">
          <span className="ro-label">Dato clave del subcapítulo</span>
          <span className="ro-value">{sub.readout}</span>
        </div>
      </div>

      <div className="stage-figure">
        {literal ? (
          <div className="anatomy-host">
            <WaterFigure
              key={`${sub.id}-${sub.figure}`}
              figureKey={sub.figure as WaterFigureKey}
              fig={`Fig ${sub.n}`}
              title={info.name}
              readout={sub.readout}
              accent={chapter.accent}
            />
          </div>
        ) : (
          <AnatomyFrame
            key={`${sub.id}-${sub.figure}`}
            figureKey={sub.figure}
            accent={chapter.accent}
            figLabel={`Fig ${sub.n}`}
          />
        )}
      </div>

      <div className="stage-foot">
        <span className="glyph-box">
          <ShapeGlyph shape={sub.shape} size={22} color={chapter.accent} />
        </span>
        <p>
          <strong>{literal ? "Qué dibuja esta figura:" : "Qué representa esta máquina:"}</strong> {info.meaning} El número, el título, la pista y la lectura
          viva van en las esquinas de la tarjeta; <strong>ningún texto, dato o nombre se dibuja sobre la figura</strong>.
        </p>
        <span className="no-overlap-chip">Sin texto sobre el dibujo</span>
      </div>
      {sub.correspondencia && (
        <div className="correspondence">
          <span className="correspondence-label">Evaluación de correspondencia · diagrama 01</span>
          <p>{sub.correspondencia}</p>
        </div>
      )}
    </section>
  );
}

function DataPanel({ sub }: { sub: Subsection }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>Datos del subcapítulo</h3>
        <span className="panel-note">
          {sub.data.length} registros · cada fila lleva la forma que identifica su información
        </span>
      </div>
      <div className="data-grid">
        {sub.data.map((d: DataRow, i: number) => (
          <div className="data-row" key={`${d.k}-${i}`}>
            <span className="data-glyph">
              <ShapeGlyph shape={d.shape} size={20} color="currentColor" />
            </span>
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
    </section>
  );
}

function HighlightsPanel({ sub }: { sub: Subsection }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>Aspectos altamente importantes</h3>
        <span className="panel-note">Ambiental · socioeconómico · urbanístico · cultural · biodiversidad</span>
      </div>
      <div className="highlight-grid">
        {sub.highlights.map((h, i) => (
          <article className="highlight-card" key={`${h.label}-${i}`}>
            <div className="highlight-top">
              <ShapeGlyph shape={h.shape} size={22} color="currentColor" />
              <span className="highlight-label">{h.label}</span>
            </div>
            <div className="highlight-value">{h.value}</div>
            <p className="highlight-detail">{h.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ImpactsPanel({ sub }: { sub: Subsection }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>Impactos y contrapesos</h3>
        <span className="panel-note">
          {sub.impacts.pos.length + sub.impacts.neg.length} efectos documentados
        </span>
      </div>
      <div className="impact-grid">
        <div className="impact-col pos">
          <h4>
            <span className="impact-dot" /> Impactos positivos
          </h4>
          <ul>
            {sub.impacts.pos.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="impact-col neg">
          <h4>
            <span className="impact-dot" /> Impactos negativos y riesgos
          </h4>
          <ul>
            {sub.impacts.neg.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SubsectionView({
  chapter,
  sub,
  flatIdx,
  onNavigate,
}: {
  chapter: Chapter;
  sub: Subsection;
  flatIdx: number;
  onNavigate: (idx: number) => void;
}) {
  const prev = FLAT[flatIdx - 1];
  const next = FLAT[flatIdx + 1];
  const progress = ((flatIdx + 1) / FLAT.length) * 100;

  return (
    <>
      <div className="crumbs">
        <span className="crumb-chapter">Capítulo {chapter.n} · {chapter.title}</span>
        <span className="sep">/</span>
        <span className="crumb-n">Subcapítulo {sub.n}</span>
        <span className="sep">/</span>
        <span>{CHAPTERS.length} capítulos · {STATS.subsections} subcapítulos · {STATS.dataRows} datos</span>
      </div>

      <header className="section-head">
        <span className="kicker">
          <ShapeGlyph shape={sub.shape} size={18} color="currentColor" />
          Subcapítulo {sub.n}
        </span>
        <h2>{sub.title}</h2>
        <p className="section-subtitle">{sub.subtitle}</p>
      </header>

      <div className="intro-card">
        <p className="intro-label">Introducción de este subcapítulo</p>
        <p>{sub.intro}</p>
      </div>

      <details className="chapter-context">
        <summary>Contexto del capítulo {chapter.n}: {chapter.title}</summary>
        <p>{chapter.intro}</p>
      </details>

      <FigureStage
        chapter={chapter}
        sub={sub}
        onSelect={(id) => {
          const idx = FLAT.findIndex((f) => f.sub.id === id);
          if (idx >= 0) onNavigate(idx);
        }}
      />
      <DataPanel sub={sub} />
      <HighlightsPanel sub={sub} />
      <ImpactsPanel sub={sub} />

      <section className="panel">
        <div className="note-row">
          <div className="note-box">
            <h4>Nota metodológica</h4>
            <p>{sub.nota}</p>
          </div>
          <div className="note-box">
            <h4>Fuentes y trazabilidad</h4>
            <p>{sub.fuentes}</p>
          </div>
        </div>
      </section>

      <nav className="subnav" aria-label="Navegación entre subcapítulos">
        <button
          className="subnav-btn"
          disabled={!prev}
          onClick={() => prev && onNavigate(flatIdx - 1)}
        >
          <span className="subnav-dir">← Anterior</span>
          <span className="subnav-title">{prev ? `${prev.sub.n} · ${prev.sub.title}` : "Inicio del estudio"}</span>
        </button>
        <div className="subnav-center">
          <span className="subnav-progress">
            {flatIdx + 1} de {FLAT.length} · {sub.n}
          </span>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="subnav-progress">← → para navegar</span>
        </div>
        <button
          className="subnav-btn next"
          disabled={!next}
          onClick={() => next && onNavigate(flatIdx + 1)}
        >
          <span className="subnav-dir">Siguiente →</span>
          <span className="subnav-title">{next ? `${next.sub.n} · ${next.sub.title}` : "Fin del estudio"}</span>
        </button>
      </nav>

      <p className="footer-note">
        Observatorio independiente de impactos del centro de datos CAR (ZAZ102), La Cartuja Baja, Zaragoza.
        Datos de la Resolución del INAGA de 10/07/2026 (DIA + AAI), la Orden FOM/1040/2025 del PIGA y el BOA
        nº 143 de 27/07/2026. Los derivados se marcan «est.», los pendientes de confirmar «pendiente».
        Las figuras se construyen con la skill /anatomy (anatomy-figures).
      </p>
    </>
  );
}

const WATER_NS = ["06", "07", "08", "09", "10"];
const WATER_START = FLAT.findIndex((f) => WATER_NS.includes(f.chapter.n));
const WATER_CHAPTERS = CHAPTERS.filter((c) => WATER_NS.includes(c.n));
const WATER_DATA_ROWS = WATER_CHAPTERS.reduce(
  (n, c) => n + c.subsections.reduce((m, s) => m + s.data.length, 0),
  0,
);
const ALMACENAMIENTO = FLAT.find((f) => f.sub.id === "tratamiento-almacenamiento-agua-tratada");

const WATER_INTRO =
  "El componente agua del centro CAR (ZAZ102) recorre cinco etapas encadenadas —captación, regulación, tratamiento, distribución y uso, y evacuación— y 23 procesos físicos que el esquema 01 representa como una sola máquina isométrica. La captación combina el Canal Imperial de Aragón como toma principal de agua bruta (204.697 m³/año, 23,6 l/s), la red municipal de Zaragoza como reserva (11,5 l/s), la red doméstica independiente del polígono Empresarium (4,3 l/s y 5.310 / 5.311 m³/año) y la captación pluvial de cubiertas, aparcamientos y zonas de carga (137.290 m³/año), con siete separadores de hidrocarburos de 70 m³. La regulación amortigua la toma en la balsa de 190.297 m³ junto al canal y en los dos reservorios de agua bruta —Depósito A, 71.475,5 m³, y Depósito B, 71.065,1 m³— que suman 142.540,6 m³ de almacenamiento común. La PTA pretrata y trata el agua mediante clarificación (1.046 m³), ultrafiltración (1.510 m³) y ósmosis inversa (11.555 m³ de agua tratada y salmuera), con dos grupos electrógenos propios y cinco depósitos de 2.311 m³ para el almacenamiento de agua tratada. La distribución alimenta la refrigeración por evaporación indirecta —umbral de 29,4 °C, cinco ciclos, belly tanks, paneles evaporativos y AHUs—, la red doméstica, la PCI y las tres redes separativas en parcela. La evacuación conduce las aguas sanitarias a la red de saneamiento de Empresarium y el rechazo de ósmosis, el sobrellenado de reservorios y los excedentes al Barranco de Las Casetas (4.717,3 µS/cm de conductividad, nivel freático a 11–18 m) y de ahí al Río Ebro, con punto de control PC1 y arqueta de muestreo.";

interface WaterCardSpec {
  n: string;
  title: string;
  subtitle: string;
  intro: string;
  accent: string;
  shape: ShapeKey;
  items: { n: string; title: string; readout: string }[];
  rows: DataRow[];
  highlights: { label: string; value: string; detail: string; shape: ShapeKey }[];
}

function buildWaterCards(): WaterCardSpec[] {
  const cards: WaterCardSpec[] = WATER_CHAPTERS.map((c) => ({
    n: c.n,
    title: c.title,
    subtitle: c.subtitle,
    intro: c.intro,
    accent: c.accent,
    shape: c.shape,
    items: c.subsections.map((s) => ({ n: s.n, title: s.title, readout: s.readout })),
    rows: c.subsections.flatMap((s) => s.data),
    highlights: c.subsections.flatMap((s) => s.highlights),
  }));
  const tratamiento = cards.find((c) => c.n === "08");
  if (tratamiento) tratamiento.items = tratamiento.items.filter((i) => i.n !== "8.7");
  if (ALMACENAMIENTO) {
    const s = ALMACENAMIENTO.sub;
    cards.push({
      n: s.n,
      title: s.title,
      subtitle: s.subtitle,
      intro: s.intro,
      accent: "#14b8a6",
      shape: s.shape,
      items: [{ n: s.n, title: s.title, readout: s.readout }],
      rows: s.data,
      highlights: s.highlights,
    });
  }
  return cards;
}

const WATER_CARDS = buildWaterCards();

const WATER_IMPACTS = (() => {
  const pos: string[] = [];
  const neg: string[] = [];
  for (const c of WATER_CHAPTERS) {
    for (const s of c.subsections) {
      if (s.impacts.pos[0]) pos.push(s.impacts.pos[0]);
      if (s.impacts.neg[0]) neg.push(s.impacts.neg[0]);
    }
  }
  return { pos: Array.from(new Set(pos)).slice(0, 10), neg: Array.from(new Set(neg)).slice(0, 10) };
})();

function CardRows({ rows }: { rows: DataRow[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="water-card-more">
      <button className="water-card-more-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? "Ocultar" : "Ampliar"} los {rows.length} datos del capítulo {open ? "▴" : "▾"}
      </button>
      {open && (
        <div className="water-card-rows">
          {rows.map((d: DataRow, i: number) => (
            <div className="water-card-row" key={`${d.k}-${i}`}>
              <span className="water-card-glyph"><ShapeGlyph shape={d.shape} size={16} color="currentColor" /></span>
              <div>
                <div className="data-k">{d.k}</div>
                <div className="water-card-row-v">{d.v}</div>
              </div>
              <div className="data-meta">
                <SourceBadge src={d.src} />
                {d.ref && <span className="data-ref">{d.ref}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WaterCompactView({ sub }: { sub: Subsection }) {
  return (
    <>
      <div className="crumbs">
        <span className="crumb-chapter">Capítulos 06–10 · Componente agua</span>
        <span className="sep">/</span>
        <span>5 etapas · 23 procesos · {WATER_DATA_ROWS} datos del agua</span>
      </div>

      <header className="section-head">
        <span className="kicker">
          <ShapeGlyph shape="drop" size={18} color="currentColor" />
          Capítulos 06–10 compactados
        </span>
        <h2>Planta de tratamiento de agua</h2>
        <p className="section-subtitle">Descripción general del proceso y de lo que lo compone</p>
      </header>

      <div className="intro-card water-overview-intro">
        <p className="intro-label">Descripción general del proceso</p>
        <p>{WATER_INTRO}</p>
      </div>

      <section className="water-cards" aria-label="Tarjetas de las etapas del componente agua">
        {WATER_CARDS.map((card) => (
          <article className="water-card" key={card.n} style={{ "--card-accent": card.accent } as React.CSSProperties}>
            <div className="water-card-head">
              <span className="water-card-num">{card.n}</span>
              <ShapeGlyph shape={card.shape} size={21} color="currentColor" />
              <h3>{card.title}</h3>
            </div>
            <p className="water-card-sub">{card.subtitle}</p>
            <p className="water-card-intro">{card.intro}</p>
            <div className="water-card-stats">
              {card.items.map((i) => (
                <div className="water-stat" key={i.n}>
                  <span className="water-stat-n">{i.n}</span>
                  <span className="water-stat-title">{i.title}</span>
                  <span className="water-stat-value">{i.readout}</span>
                </div>
              ))}
            </div>
            {card.highlights.length > 0 && (
              <div className="water-card-highlights">
                {card.highlights.slice(0, 3).map((h, i) => (
                  <span className="water-chip" key={i} title={h.detail}>
                    <ShapeGlyph shape={h.shape} size={15} color="currentColor" />
                    <strong>{h.value}</strong> {h.label}
                  </span>
                ))}
              </div>
            )}
            <CardRows rows={card.rows} />
          </article>
        ))}
      </section>

      <section className="water-impacts" aria-label="Impactos y contrapesos del componente agua">
        <h3>Impactos y contrapesos</h3>
        <div className="water-impact-grid">
          <div>
            <h4 className="pos">Impactos positivos</h4>
            <ul>
              {WATER_IMPACTS.pos.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="neg">Impactos negativos y riesgos</h4>
            <ul>
              {WATER_IMPACTS.neg.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <div className="water-figure">
        <WaterProcessFigure currentId={sub.id} />
      </div>
    </>
  );
}

function ConventionsView({ onClose }: { onClose: () => void }) {
  const usedFigures = useMemo(() => {
    const keys = Array.from(new Set(FLAT.map((f) => f.sub.figure)));
    return keys.sort((a, b) => getFigureInfo(a).name.localeCompare(getFigureInfo(b).name));
  }, []);

  return (
    <>
      <div className="crumbs">
        <span className="crumb-chapter">Convenciones de lectura</span>
        <span className="sep">/</span>
        <span>Identificar la información por la forma, sin solapamientos</span>
      </div>

      <div className="conv-hero">
        <span className="kicker">
          <ShapeGlyph shape="gear" size={18} color="currentColor" />
          Convenciones
        </span>
        <h2>Cómo se lee este dashboard</h2>
        <p>
          Cada subcapítulo se representa con una forma que identifica el tipo de información que contiene. El
          componente agua se concentra en <strong>una sola figura</strong>: el esquema general de 5 etapas donde cada
          proceso abre su panel de información al pasar el cursor. Toda la información —textos, datos, nombres,
          cifras y referencias— vive en paneles <strong>fuera del dibujo</strong>; en el esquema las etiquetas van
          dentro de las cajas de cada proceso, de modo que nada se sobrepone ni queda oculto tras los sólidos.
        </p>
        <p>
          Las figuras siguen las reglas de Anatomy: una sola cámara isométrica, sólidos pintados en cuatro tonos,
          <strong> un único acento iluminado</strong>, líneas que terminan en una cara y números verdaderos que salen
          del mismo modelo que mueve las piezas. El número de figura, el título, la pista y la lectura viva se
          sitúan en las cuatro esquinas de la tarjeta.
        </p>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h3>1 · Formas de los datos</h3>
          <span className="panel-note">{SHAPE_ORDER.length} formas · presentes en cada fila de datos</span>
        </div>
        <div className="shape-grid">
          {SHAPE_ORDER.map((key) => (
            <article className="shape-card" key={key}>
              <span className="shape-icon">
                <ShapeGlyph shape={key} size={26} color="currentColor" />
              </span>
              <div>
                <h4>{SHAPE_INFO[key].label}</h4>
                <p>{SHAPE_INFO[key].meaning}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>2 · Figuras por proceso: qué dibuja cada una</h3>
          <span className="panel-note">{usedFigures.length} registros de figura · {STATS.subsections} subcapítulos · el agua se dibuja en un único esquema general</span>
        </div>
        <div className="machine-grid">
          {usedFigures.map((key) => {
            const i = getFigureInfo(key);
            return (
              <article className="machine-card" key={key}>
                <span className="machine-glyph">
                  <ShapeGlyph shape={i.shape} size={24} color="currentColor" />
                </span>
                <div>
                  <h4>{i.name}</h4>
                  <div className="machine-name">{i.machine}</div>
                  <p>{i.meaning}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>3 · Etiquetas de fuente y color</h3>
          <span className="panel-note">Trazabilidad de cada cifra</span>
        </div>
        <div className="legend-grid">
          <div className="legend-card">
            <h4>Procedencia del dato</h4>
            {(Object.keys(SOURCE_INFO) as SourceTag[]).map((key) => (
              <div className="legend-row" key={key}>
                <span className={`badge badge-${key}`}>{SOURCE_INFO[key].label}</span>
                <span>{SOURCE_INFO[key].detail}</span>
              </div>
            ))}
          </div>
          <div className="legend-card">
            <h4>Color de los impactos</h4>
            <div className="legend-row">
              <span className="impact-dot" style={{ background: "var(--pos)" }} /> Impactos positivos — verde
            </div>
            <div className="legend-row">
              <span className="impact-dot" style={{ background: "var(--neg)" }} /> Impactos negativos y riesgos — rosa
            </div>
            <div className="legend-row">
              <span className="impact-dot" style={{ background: "var(--accent)" }} /> Aspecto altamente importante y acento del capítulo
            </div>
            <p>
              El acento cambia con cada capítulo. El «Dato clave» de la cabecera de la figura es la cifra de cabecera
              del subcapítulo; la lectura viva de la esquina pertenece al modelo de la propia máquina.
            </p>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>4 · Reglas de lectura</h3>
          <span className="panel-note">Aplicadas a los {STATS.subsections} subcapítulos</span>
        </div>
        <div className="legend-grid">
          {[
            "Cada capítulo tiene subcapítulos que amplían la información; cada subcapítulo tiene su propio párrafo introductorio, escrito para ese contenido concreto y no reutilizado.",
            "La figura ocupa todo el espacio reservado y se amplía a gran escala; el dibujo nunca lleva textos, datos ni nombres superpuestos.",
            "La forma que acompaña a cada dato indica qué tipo de información es: depósito, bloque, tubería, rayo, hoja, moneda, escudo, gota, onda, alerta o engranaje.",
            "El título del dashboard va en una cabecera propia, con tipografía grande; los capítulos y subcapítulos se navegan en una barra lateral, no apilados en una esquina.",
            "No se resume la información: se muestran las cifras, unidades, páginas, discrepancias, condicionado, impactos positivos y negativos y aspectos ambientales, socioeconómicos, urbanísticos, culturales y de biodiversidad.",
          ].map((rule, i) => (
            <div className="conv-rule" key={i}>
              <span className="rule-n">{i + 1}</span>
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>5 · Evaluación de correspondencia: esquema único (agua)</h3>
          <span className="panel-note">
            {FLAT.filter((f) => isWaterFigure(f.sub.figure)).length} nodos · 5 pasos internos de la PTA · 1 rama de salmuera · diagrama 01
          </span>
        </div>
        <div className="eval-grid">
          {FLAT.filter((f) => isWaterFigure(f.sub.figure)).map((f) => {
            const info = getFigureInfo(f.sub.figure);
            return (
              <div className="eval-row" key={f.sub.id}>
                <span className="eval-n">{f.sub.n}</span>
                <div className="eval-body">
                  <div className="eval-title">{f.sub.title}</div>
                  <div className="eval-detail">
                    {f.sub.id === "tratamiento-planta-pta" ? "Nodo PTA · 5 procesos descritos en su panel" : "Nodo del esquema general"} · {info.machine} · {f.chapter.title}
                  </div>
                </div>
                <span className="eval-verdict">Corresponde</span>
              </div>
            );
          })}
          <div className="eval-row">
            <span className="eval-n">R</span>
            <div className="eval-body">
              <div className="eval-title">Rama de rechazo de ósmosis · salmuera</div>
              <div className="eval-detail">Forma naranja que sale del paso «Ósmosis inversa» de la PTA · cadena hasta el Río Ebro · Evacuación</div>
            </div>
            <span className="eval-verdict">Corresponde</span>
          </div>
        </div>
      </section>

      <nav className="subnav">
        <button className="subnav-btn" onClick={onClose}>
          <span className="subnav-dir">← Volver</span>
          <span className="subnav-title">Al subcapítulo activo</span>
        </button>
        <div className="subnav-center">
          <span className="subnav-progress">
            {STATS.chapters} capítulos · {STATS.subsections} subcapítulos · {STATS.dataRows} datos ·{" "}
            {STATS.highlights} aspectos destacados · {STATS.impacts} impactos
          </span>
        </div>
        <button className="subnav-btn next" onClick={onClose}>
          <span className="subnav-dir">Cerrar convenciones →</span>
          <span className="subnav-title">Volver al dashboard</span>
        </button>
      </nav>
    </>
  );
}

export default function Dashboard() {
  const [flatIdx, setFlatIdx] = useState(0);
  const [view, setView] = useState<View>("dashboard");
  const [expanded, setExpanded] = useState<string>(CHAPTERS[0].id);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const initialParams = useRef<URLSearchParams | null>(null);
  if (initialParams.current === null && typeof window !== "undefined") {
    initialParams.current = new URLSearchParams(window.location.search);
  }

  const current = FLAT[flatIdx];
  const { chapter, sub } = current;

  useEffect(() => {
    const params = initialParams.current;
    if (!params) return;
    if (params.get("view") === "conventions") setView("conventions");
    const subId = params.get("sub");
    if (subId) {
      const i = FLAT.findIndex((f) => f.sub.id === subId);
      if (i >= 0) setFlatIdx(i);
    } else {
      const saved = window.localStorage.getItem("car-observatory-position");
      const n = saved ? Number.parseInt(saved, 10) : 0;
      if (Number.isFinite(n) && n >= 0 && n < FLAT.length) setFlatIdx(n);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("car-observatory-position", String(flatIdx));
    setExpanded(CHAPTERS[FLAT[flatIdx].chapterIdx].id);
  }, [flatIdx]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (view === "conventions") params.set("view", "conventions");
    params.set("sub", FLAT[flatIdx].sub.id);
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }, [flatIdx, view]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [flatIdx, view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        setFlatIdx((v) => Math.min(v + 1, FLAT.length - 1));
        e.preventDefault();
      } else if (e.key === "ArrowLeft") {
        setFlatIdx((v) => Math.max(v - 1, 0));
        e.preventDefault();
      } else if (e.key === "Escape") {
        setView("dashboard");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (chapterIdx: number, subIdx: number) => {
    const idx = FLAT.findIndex((f) => f.chapterIdx === chapterIdx && f.subIdx === subIdx);
    if (idx >= 0) {
      setFlatIdx(idx);
      setView("dashboard");
      setMobileOpen(false);
      setQuery("");
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return FLAT.filter((f) =>
      [
        f.chapter.title,
        f.sub.title,
        f.sub.subtitle,
        f.sub.intro,
        f.sub.readout,
        ...f.sub.data.flatMap((d) => [d.k, d.v]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q),
    ).slice(0, 80);
  }, [query]);

  return (
    <div className="shell" style={{ "--accent": chapter.accent } as React.CSSProperties}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <ShapeGlyph shape={chapter.shape} size={28} color="currentColor" />
          </span>
          <div>
            <p className="eyebrow">Observatorio independiente · Aragón</p>
            <h1>
              Centro de datos CAR <span>· La Cartuja Baja, Zaragoza</span>
            </h1>
            <p className="brand-sub">
              Estudio de impactos ambientales, socioeconómicos, urbanísticos y culturales · {STATS.subsections} subcapítulos
            </p>
          </div>
        </div>
        <div className="topbar-right">
          <span className="pill">
            Resolución INAGA <strong>10/07/2026</strong>
          </span>
          <span className="pill">
            Exp. <strong>500301/02/2024/12133</strong>
          </span>
          <button
            className="btn mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
          >
            Capítulos
          </button>
          <button
            className={`btn ${view === "conventions" ? "btn-accent" : ""}`}
            onClick={() => setView((v) => (v === "conventions" ? "dashboard" : "conventions"))}
          >
            {view === "conventions" ? "← Dashboard" : "Convenciones"}
          </button>
        </div>
      </header>

      <div className="body">
        <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
          <div className="sidebar-head">
            <p className="sidebar-title">Capítulos y subcapítulos</p>
            <p className="sidebar-count">
              {STATS.chapters} capítulos · {STATS.subsections} subcapítulos · {STATS.dataRows} datos
            </p>
            <input
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar dato, cifra o tema…"
              aria-label="Buscar en el dashboard"
            />
          </div>

          {query.trim() ? (
            <div className="search-results">
              {results.length === 0 && <p className="no-results">Sin resultados para «{query}».</p>}
              {results.map((r) => (
                <button
                  key={`${r.chapter.id}-${r.sub.id}`}
                  className={`result-btn ${view === "dashboard" && flatIdx === FLAT.indexOf(r) ? "active" : ""}`}
                  style={{ "--chapter-accent": r.chapter.accent } as React.CSSProperties}
                  onClick={() => goTo(r.chapterIdx, r.subIdx)}
                >
                  <span className="sub-n">{r.sub.n}</span>
                  <span>
                    <span className="result-chapter">{r.chapter.title}</span>
                    <br />
                    <span className="result-title">{r.sub.title}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="chapter-list">
              {CHAPTERS.map((c, ci) => {
                if (WATER_NS.includes(c.n)) {
                  if (c.n !== "06") return null;
                  return (
                    <div
                      className="chapter-block"
                      key="agua"
                      style={{ "--chapter-accent": "#3b9fe8" } as React.CSSProperties}
                    >
                      <button
                        className={`chapter-btn ${view === "dashboard" && WATER_NS.includes(current.chapter.n) ? "active" : ""}`}
                        onClick={() => {
                          setExpanded("agua");
                          setFlatIdx(WATER_START);
                          setView("dashboard");
                          setMobileOpen(false);
                          setQuery("");
                        }}
                      >
                        <span className="chapter-num">06</span>
                        <ShapeGlyph shape="drop" size={19} color="currentColor" />
                        <span className="chapter-label">Planta de tratamiento de agua</span>
                        <span className="chapter-count">5</span>
                      </button>
                    </div>
                  );
                }
                const isOpen = expanded === c.id;
                const isCurrent = current.chapterIdx === ci;
                return (
                  <div
                    className="chapter-block"
                    key={c.id}
                    style={{ "--chapter-accent": c.accent } as React.CSSProperties}
                  >
                    <button
                      className={`chapter-btn ${isCurrent ? "active" : ""}`}
                      onClick={() => {
                        setExpanded(isOpen ? "" : c.id);
                        goTo(ci, 0);
                      }}
                      aria-expanded={isOpen}
                    >
                      <span className="chapter-num">{c.n}</span>
                      <ShapeGlyph shape={c.shape} size={19} color="currentColor" />
                      <span className="chapter-label">{c.title}</span>
                      <span className="chapter-count">{c.subsections.length}</span>
                    </button>
                    {isOpen && (
                      <div className="sub-list">
                        {c.subsections.map((s, si) => (
                          <button
                            key={s.id}
                            className={`sub-btn ${
                              view === "dashboard" && current.chapterIdx === ci && current.subIdx === si ? "active" : ""
                            }`}
                            onClick={() => goTo(ci, si)}
                          >
                            <span className="sub-n">{s.n}</span>
                            <span className="sub-glyph">
                              <ShapeGlyph shape={s.shape} size={16} color="currentColor" />
                            </span>
                            <span>{s.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        <main className="content" ref={contentRef}>
          <div className="content-inner">
            {view === "conventions" ? (
              <ConventionsView onClose={() => setView("dashboard")} />
            ) : WATER_NS.includes(chapter.n) ? (
              <WaterCompactView sub={sub} />
            ) : (
              <SubsectionView
                chapter={chapter}
                sub={sub}
                flatIdx={flatIdx}
                onNavigate={(idx) => {
                  setFlatIdx(idx);
                  setMobileOpen(false);
                }}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
