"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Tokens } from "anatomy-figures";
import { CHAPTERS, FLAT, STATS, type LocatedSubsection } from "./data/content";
import type { Chapter, DataRow, FigureKey, ShapeKey, SourceTag, Subsection } from "./data/types";
import { FIGURES, getFigureInfo, isWaterFigure } from "./figures";
import { WaterFigure, type WaterFigureKey } from "./waterFigures";
import { WaterProcessFigure } from "./waterProcessFigureV2";
import { EnergyProcessFigure } from "./energyProcessFigure";
import { CampusProcessFigure } from "./campusProcessFigure";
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
const ALMACENAMIENTO = FLAT.find((f) => f.sub.id === "tratamiento-almacenamiento-agua-tratada");

const WATER_BLURBS: Record<string, string> = {
  "06": "El Canal Imperial aporta 204.697 m³/año de agua bruta para refrigeración, concentrados en solo tres meses. Los 81.879 m³ de julio y agosto se explican por el umbral de 29,4 °C: por encima de esa temperatura exterior se activan los paneles evaporativos y el campus deja de funcionar en enfriamiento libre (free cooling). Esa punta coincide con el máximo estrés hídrico estival y con la campaña de riego.",
  "07": "La toma no es continua: se concentra en junio–agosto mientras el canal atiende también los regadíos. Por eso la Autorización Ambiental Integrada (AAI) exige una balsa de 190.297 m³ con autonomía mínima de un mes y dos reservorios que suman 142.540,6 m³, el 69,6 % de la demanda anual. Amortiguan la estacionalidad del canal y desacoplan el campus de los déficits que el considerando IX admite como subsanables.",
  "08": "El agua del canal llega con sólidos y sales, así que la Planta de Tratamiento de Agua (PTA) no la potabiliza: la prepara para las membranas. Clarificación (1.046 m³), ultrafiltración (1.510 m³) y ósmosis inversa (11.555 m³) se encadenan con tanques intermedios para proteger cada etapa; la dosificación química anual y los dos grupos electrógenos propios sostienen ese proceso continuo.",
  "09": "El agua tratada va a la refrigeración, no a las personas: 210 empleados consumen 5.311 m³/año mientras la cabecera mueve 11.555 m³ hacia siete naves A–G. Solo por encima de 29,4 °C se evaporan los paneles, con cinco ciclos de concentración para limitar las purgas; las tres redes separativas evitan mezclar sanitarias, rechazo y pluviales.",
  "10": "Lo que sale no vuelve al circuito: la salmuera de la ósmosis (2 × 1.698 m³), los 120.000 m³/año de sobrellenado y las aguas sanitarias confluyen en el Barranco de Las Casetas y el Ebro, la masa de agua «Río Ebro desde el río Gállego hasta el río Ginel» (ES091MSPF454). Se eligió este cauce por sus terrazas permeables frente al Val de las Vacas; el punto de control 1 (PC1) vigila 4.717,3 µS/cm de conductividad y ocho parámetros con control bimestral.",
  "8.7": "Cinco depósitos de 2.311 m³ (11.555 m³) separan la producción de la Planta de Tratamiento de Agua (PTA) del consumo de las naves: la ósmosis inversa fabrica agua tratada de forma continua, pero la refrigeración solo la pide cuando se superan los 29,4 °C. El parque de 19 tanques y la línea separada de salmuera evitan mezclar el permeado con el rechazo salino.",
};

interface WaterCardSpec {
  key: string;
  stage: string;
  title: string;
  blurb: string;
  accent: string;
  shape: ShapeKey;
  items: { title: string; readout: string }[];
  rows: DataRow[];
  highlights: { label: string; value: string; detail: string; shape: ShapeKey }[];
  showRows: boolean;
}

function buildWaterCards(): WaterCardSpec[] {
  const cards: WaterCardSpec[] = WATER_CHAPTERS.map((c) => ({
    key: c.n,
    stage: c.n,
    title: c.title,
    blurb: WATER_BLURBS[c.n],
    accent: c.accent,
    shape: c.shape,
    items: c.subsections
      .filter((s) => !(c.n === "08" && s.n === "8.7"))
      .map((s) => ({ title: s.title, readout: s.readout })),
    rows: c.subsections.flatMap((s) => s.data),
    highlights: c.subsections.flatMap((s) => s.highlights),
    showRows: false,
  }));

  const captacion = cards.find((c) => c.key === "06");
  if (captacion) {
    captacion.items = [];
    captacion.highlights = [];
    captacion.rows = captacion.rows.filter((r) => ["Junio", "Julio", "Agosto"].includes(r.k)).slice(0, 3);
    captacion.showRows = true;
  }

  if (ALMACENAMIENTO) {
    const s = ALMACENAMIENTO.sub;
    cards.push({
      key: s.id,
      stage: "8.7",
      title: s.title,
      blurb: WATER_BLURBS["8.7"],
      accent: "#14b8a6",
      shape: s.shape,
      items: [{ title: s.title, readout: s.readout }],
      rows: s.data,
      highlights: s.highlights,
      showRows: false,
    });
  }
  return cards;
}

const WATER_CARDS = buildWaterCards();

const WATER_CARD_STAGES = new Set([...WATER_NS, "8.7"]);
const WATER_CARD_BY_SUB = new Map<string, string>();
for (const f of FLAT) {
  if (WATER_NS.includes(f.chapter.n)) {
    WATER_CARD_BY_SUB.set(f.sub.id, f.sub.n === "8.7" ? "8.7" : f.chapter.n);
  }
}
WATER_CARD_BY_SUB.set("rama-rechazo-osmosis", "10");

interface WaterAxisImpact {
  axis: string;
  side: "pos" | "neg";
  title: string;
  text: string;
  basis: string;
}

const WATER_AXIS_IMPACTS: WaterAxisImpact[] = [
  {
    axis: "Hídrico", side: "pos", title: "Disponibilidad de recursos confirmada",
    text: "La Confederación Hidrográfica del Ebro (CHE) declaró disponibilidad de recursos en origen para las nuevas demandas hídricas del campus.",
    basis: "Informe de la Oficina de Planificación Hidrológica de 18/03/2025; el condicionado 2.2 de la Autorización Ambiental Integrada (AAI) subordina las dotaciones al Plan Hidrológico vigente y acota la toma a 23,6 l/s del Canal Imperial (AAI págs. 15–16, 45).",
  },
  {
    axis: "Social", side: "pos", title: "Nivel de servicio preservado",
    text: "La válvula reguladora de 4,3 l/s en la acometida de Empresarium limita la detracción instantánea para los demás usuarios.",
    basis: "Informe municipal de 24/01/2025; la Autorización Ambiental Integrada (AAI) solo admite una ligera disminución de presión en algunos puntos de la red (AAI pág. 9).",
  },
  {
    axis: "Cultural", side: "pos", title: "Patrimonio hidráulico bajo control",
    text: "El Canal Imperial es Bien de Interés Cultural (BIC) con perímetro de protección de 3 m, lo que obliga a seguimiento arqueológico continuo en las zanjas del ramal de 4,6 km.",
    basis: "Resolución hidráulica de 10/10/2025 y condicionado de la Declaración de Impacto Ambiental (DIA): la obra queda sujeta a vigilancia del patrimonio de Aragón.",
  },
  {
    axis: "Gobernanza", side: "pos", title: "Control público del vertido",
    text: "El punto de control 1 (PC1), ocho parámetros de doble umbral, control bimestral municipal y canon de 3.282,75 €/año someten el vertido a seguimiento administrativo.",
    basis: "Decreto 38/2004, Orden TED/1191/2024 y expediente de la Confederación Hidrográfica del Ebro (CHE) 2025-S-433, con vigencia renovable de cinco años; Autorización Ambiental Integrada (AAI), págs. 8, 62, 66–67.",
  },
  {
    axis: "Económico", side: "pos", title: "Infraestructura a cargo del promotor",
    text: "Balsa de 190.297 m³, ramal de 4,6 km, la Planta de Tratamiento de Agua (PTA) y dos grupos electrógenos propios son inversión privada en infraestructura hídrica, sin cargo a la red municipal.",
    basis: "Los cuatro convenios del Plan de Interés General de Aragón (PIGA) reparten titularidades, acometidas y refuerzos entre ADSS, Endesa y las entidades urbanísticas de conservación.",
  },
  {
    axis: "Ambiental", side: "pos", title: "Free cooling la mayor parte del año",
    text: "El campus solo consume agua de refrigeración cuando la temperatura exterior supera 29,4 °C; cinco ciclos de concentración reducen las purgas.",
    basis: "Estudio de Impacto Ambiental (EsIA) y Autorización Ambiental Integrada (AAI), pág. 43; 204.697 m³/año equivalen al 0,022 % de los ~950 hm³/año estimados del canal (derivado, pendiente de confirmar con la Confederación Hidrográfica del Ebro, CHE).",
  },
  {
    axis: "Hídrico", side: "neg", title: "Punta estival sobre el regadío",
    text: "81.879 m³ en julio y otros 81.879 m³ en agosto concentran la toma en el momento de mayor estrés hídrico y de campaña de riego.",
    basis: "Nota (2) de la tabla 2.2 de la Autorización Ambiental Integrada (AAI), pág. 45; Ecologistas en Acción y Amigos de la Tierra alegan competencia con agricultura y ganadería y piden analizar el índice de explotación de la cuenca del Ebro.",
  },
  {
    axis: "Ambiental", side: "neg", title: "Salmuera continua al Ebro",
    text: "El rechazo de ósmosis, con 4.717,3 µS/cm de conductividad estimada, llega por el Barranco de Las Casetas a la masa de agua «Río Ebro desde el río Gállego hasta el río Ginel» (ES091MSPF454).",
    basis: "Estudio de Impacto Ambiental (EsIA) y Autorización Ambiental Integrada (AAI), págs. 57–61: caudal continuo sobre un cauce discontinuo, con nivel freático a 11–18 m y riesgo de infiltración al acuífero.",
  },
  {
    axis: "Territorial", side: "neg", title: "Déficits estructurales admitidos",
    text: "El considerando IX reconoce posibles déficits que exigirían actuaciones estructurales de mejora en el sistema del canal.",
    basis: "Autorización Ambiental Integrada (AAI), pág. 16; la disponibilidad declarada por la Confederación Hidrográfica del Ebro (CHE) no elimina las obras ni la revisión en situación de sequía (art. 104 del Texto Refundido de la Ley de Aguas, TRLA).",
  },
  {
    axis: "Económico", side: "neg", title: "Canon marginal frente a la magnitud de la obra",
    text: "3.282,75 €/año por 120.000 m³/año de vertido autorizado (0,02736 €/m³) es un coste casi simbólico.",
    basis: "Autorización Ambiental Integrada (AAI), págs. 66–67, frente a un programa regional de 36.700 M€ [est] no autorizado en esta AAI y a un consumo eléctrico del 30,8 % de la demanda de Aragón de 2025.",
  },
  {
    axis: "Social", side: "neg", title: "Reserva que recae en la red urbana",
    text: "La fuente de reserva de 11,5 l/s (993,6 m³/día) está ligada a una ligera disminución de presión en puntos de la red de Zaragoza.",
    basis: "Informe municipal de 24/01/2025, recogido en la Autorización Ambiental Integrada (AAI), pág. 9: en contingencia, la continuidad del campus se traslada al abastecimiento urbano.",
  },
  {
    axis: "Biodiversidad", side: "neg", title: "Hábitat prioritario en el ámbito",
    text: "La parcela alberga el Hábitat de Interés Comunitario (HIC) 1520* de estepas yesosas y se proyecta sobre un área de interés del futuro Plan de Conservación de la alondra ricotí.",
    basis: "DOC-A págs. 22–24; la reposición 1:1 de los Hábitats de Interés Comunitario (HIC) 1520*/6220* y el Lugar de Importancia Comunitaria (LIC) ES2430091-1 a 3.439 m sostienen la conclusión oficial de no afección a Red Natura 2000.",
  },
];

function WaterCompactView({ sub, focusCardId }: { sub: Subsection; focusCardId: string | null }) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    const stage = WATER_CARD_BY_SUB.get(id) ?? (WATER_CARD_STAGES.has(id) ? id : undefined);
    if (!stage) return;
    setSelectedCard(stage);
    document.getElementById(`water-card-${stage}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <header className="section-head water-title">
        <h2>Planta de tratamiento de agua</h2>
      </header>

      <div className="water-figure">
        <WaterProcessFigure currentId={sub.id} onSelect={handleSelect} />
      </div>

      <section className="water-cards" aria-label="Tarjetas de las etapas del componente agua">
        {WATER_CARDS.map((card) => (
          <article
            className={`water-card ${selectedCard === card.stage || focusCardId === `water-card-${card.stage}` ? "selected" : ""}`}
            id={`water-card-${card.stage}`}
            key={card.key}
            style={{ "--card-accent": card.accent } as React.CSSProperties}
          >
            <div className="water-card-head">
              <ShapeGlyph shape={card.shape} size={21} color="currentColor" />
              <h3>{card.title}</h3>
            </div>
            <p className="water-card-blurb">{card.blurb}</p>

            {card.showRows ? (
              <div className="water-card-rows">
                {card.rows.map((d: DataRow, i: number) => (
                  <div className="data-row water-card-row" key={`${d.k}-${i}`}>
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
            ) : (
              <>
                {card.items.length > 0 && (
                  <div className="water-card-stats">
                    {card.items.map((i) => (
                      <div className="water-stat" key={i.title}>
                        <span className="water-stat-title">{i.title}</span>
                        <span className="water-stat-value">{i.readout}</span>
                      </div>
                    ))}
                  </div>
                )}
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
              </>
            )}
          </article>
        ))}
      </section>

      <section className="water-impacts" aria-label="Impactos y contrapesos del componente agua">
        <h3>Impactos y contrapesos</h3>
        <p className="water-impacts-lead">Cómo afecta esta megaobra a Aragón en los ejes ambiental, hídrico, social, económico, cultural y territorial, con su fundamento en el expediente.</p>
        <div className="water-impact-grid">
          {(["pos", "neg"] as const).map((side) => (
            <div key={side}>
              <h4 className={side}>{side === "pos" ? "Impactos positivos" : "Impactos negativos y riesgos"}</h4>
              <div className="axis-list">
                {WATER_AXIS_IMPACTS.filter((i) => i.side === side).map((i) => (
                  <article className={`axis-impact ${side}`} key={i.title}>
                    <span className="axis-badge">{i.axis}</span>
                    <h5>{i.title}</h5>
                    <p className="axis-text">{i.text}</p>
                    <p className="axis-basis">{i.basis}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const ENERGY_NS = ["11", "12", "13", "14"];
const ENERGY_START = FLAT.findIndex((f) => ENERGY_NS.includes(f.chapter.n));
const CAMPUS_START = FLAT.findIndex((f) => f.chapter.id === "campus");
const SIDEBAR_TERRITORY = CHAPTERS.filter(
  (c) => c.id !== "campus" && !WATER_NS.includes(c.n) && !ENERGY_NS.includes(c.n),
);

const ENERGY_CARDS: {
  stage: string;
  title: string;
  blurb: string;
  accent: string;
  shape: ShapeKey;
  stats: { title: string; value: string }[];
}[] = [
  {
    stage: "E1",
    title: "Acometida y distribución eléctrica",
    accent: "#3b9fe8",
    shape: "bolt",
    blurb: "Un único campus pide 3.279,97 GWh/año, el 30,8 % de los 10.659 GWh que consumió Aragón en 2025, así que la acometida no puede apoyarse en la red de distribución: entra por transporte a 132/220 kV desde Montetorrero y baja a 15 kV en dos subestaciones propias. Los cuatro convenios del Plan de Interés General de Aragón (PIGA) reparten quién construye, quién es titular y quién refuerza la malla de la Comarca Central.",
    stats: [
      { title: "Consumo autorizado", value: "3.279,97 GWh/año" },
      { title: "Demanda de Aragón 2025", value: "10.659 GWh" },
      { title: "Peso regional", value: "~30,8 %" },
      { title: "Subestaciones propias", value: "2 (tipo 3)" },
      { title: "Tensión de acometida", value: "132 kV y 220 kV" },
      { title: "Líneas interiores", value: "15 kV" },
      { title: "Convenios del PIGA", value: "4" },
    ],
  },
  {
    stage: "E2",
    title: "Consumo en las naves",
    accent: "#17a398",
    shape: "building",
    blurb: "La electricidad no se gasta en personas sino en racks: 210 empleados fijos para siete naves A–G y 3.279,97 GWh/año de carga. Cada data hall lleva baterías de litio en los racks y cuadros con baterías de ácido-plomo del sistema de alimentación ininterrumpida (SAI) para no perder el suministro, mientras las unidades de tratamiento de aire (AHU) a ambos lados y los paneles evaporativos añaden la carga térmica que dispara el consumo cuando sube la temperatura exterior.",
    stats: [
      { title: "Naves de datos", value: "7 · A–G" },
      { title: "Empleados fijos", value: "210" },
      { title: "Cuartos eléctricos", value: "7" },
      { title: "Hogares equivalentes", value: "~937.000 [est]" },
      { title: "Transformadores", value: "Secos, por edificio" },
      { title: "Operación", value: "3 turnos · 24×365" },
      { title: "Densidad de personal", value: "~0,13 / 1.000 m²" },
    ],
  },
  {
    stage: "E3",
    title: "Respaldo (generación propia)",
    accent: "#e07b39",
    shape: "alert",
    blurb: "Si cae la red pública, 184 grupos electrógenos —el expediente también habla de 118— sostienen el campus con 498,76 MWe eléctricos y 1.373,82 MWt térmicos, repartidos por naves en tipos de 2,8 MWe / 7,86 MWt. De ahí los belly tanks de doble pared, los depósitos de 677 m³, las chimeneas de 15 m y un programa de tres pruebas al año que explica el combustible, la autonomía de 72 h y el Catálogo de Actividades Potencialmente Contaminadoras de la Atmósfera (CAPCA).",
    stats: [
      { title: "Grupos electrógenos", value: "184 (118 en derivados)" },
      { title: "Potencia eléctrica", value: "498,76 MWe" },
      { title: "Potencia térmica", value: "1.373,82 MWt" },
      { title: "Tipo 1", value: "2,8 MWe / 7,86 MWt" },
      { title: "Belly tanks", value: "18 m³ / 5 m³" },
      { title: "Depósitos por nave", value: "3 × 677 m³" },
      { title: "Chimeneas", value: "15 m × 0,6 m" },
      { title: "Combustible", value: "3.422,3 m³ (gasóleo + HVO)" },
      { title: "Pruebas", value: "3/año · 17 h + 27 h" },
      { title: "Autorización", value: "AR/AA-4108 · 184 focos" },
    ],
  },
  {
    stage: "E4",
    title: "Generación renovable y compromiso",
    accent: "#6ee7a8",
    shape: "leaf",
    blurb: "La planta fotovoltaica (FV) flotante de 5.750 kilovatios pico (kWp), con 11.656 módulos de 590 vatios pico (Wp), se monta sobre los reservorios para no ocupar suelo, pero su producción estimada de ~8,3 GWh/año es marginal frente al consumo autorizado: el cambio real es el compromiso 1.8 de 100 % renovable en 2030, que anula el alcance 2 y lleva la huella de 1.842.326 a 526.574 toneladas de CO₂ equivalente (tCO₂e) al año, el 4 % de las emisiones de Aragón.",
    stats: [
      { title: "FV flotante", value: "5.750 kWp" },
      { title: "Módulos", value: "11.656 × 590 Wp" },
      { title: "Producción PVGIS", value: "~8,3 GWh/año [est]" },
      { title: "Compromiso 1.8", value: "100 % en 2030" },
      { title: "Huella actual", value: "1.842.326 tCO₂e/año" },
      { title: "Huella post-2030", value: "526.574 tCO₂e/año" },
      { title: "Peso en Aragón", value: "4 % de las emisiones" },
      { title: "Metodología", value: "MITECO v.28 · mix 0,26" },
    ],
  },
];

const ENERGY_AXIS_IMPACTS: WaterAxisImpact[] = [
  {
    axis: "Económico", side: "pos", title: "Refuerzo de la malla eléctrica regional",
    text: "Los cuatro convenios del Plan de Interés General de Aragón (PIGA) y las acometidas a 132/220 kV obligan a reforzar la red de la Comarca Central, infraestructura que permanece en el territorio.",
    basis: "Plan de Interés General de Aragón (PIGA), cuatro convenios (ADSS, Endesa, entidades urbanísticas); Autorización Ambiental Integrada (AAI), págs. 47–51; el campus concentra el 30,8 % de la demanda aragonesa de 2025.",
  },
  {
    axis: "Ambiental", side: "pos", title: "Compromiso 100 % renovable en 2030",
    text: "La condición 1.8 anula el alcance 2 de la huella de carbono: de 1.842.326 a 526.574 toneladas de CO₂ equivalente (tCO₂e) al año para todas las operaciones.",
    basis: "Calculadora de huella de carbono del Ministerio para la Transición Ecológica y el Reto Demográfico (MITECO) v.28, factor de mix 0,26; Autorización Ambiental Integrada (AAI), pág. 30; 4 % de las emisiones de Aragón de 2022.",
  },
  {
    axis: "Ambiental", side: "pos", title: "Planta fotovoltaica flotante sin ocupar suelo",
    text: "11.656 módulos de 590 vatios pico (Wp) sobre los dos reservorios evitan nueva ocupación de suelo y aportan ~8,3 GWh/año de autoconsumo.",
    basis: "Autorización Ambiental Integrada (AAI), págs. 30, 45; estimación del sistema de información geográfica fotovoltaica (PVGIS) [est], producción marginal frente a los 3.279,97 GWh/año autorizados.",
  },
  {
    axis: "Gobernanza", side: "pos", title: "Focos de combustión registrados",
    text: "La autorización del Catálogo de Actividades Potencialmente Contaminadoras de la Atmósfera (CAPCA) y el registro de instalaciones de combustión medianas (ICM) (AR/AA-4108, 184 focos) acotan emisiones, ensayos y escenarios de emergencia de los generadores.",
    basis: "Condicionado 2.2 y Anexos II.B y III de la Autorización Ambiental Integrada (AAI); registro de instalaciones de combustión medianas y programa de tres pruebas anuales.",
  },
  {
    axis: "Social", side: "pos", title: "Continuidad del suministro crítico",
    text: "El sistema de alimentación ininterrumpida (SAI), con baterías de ácido-plomo y baterías de litio en los racks sostienen la operación 24×365 de las siete naves ante un corte de red.",
    basis: "Autorización Ambiental Integrada (AAI), págs. 40–43; 210 empleados fijos en tres turnos, con una densidad derivada de ~0,13 trabajadores por 1.000 m² [est].",
  },
  {
    axis: "Territorial", side: "pos", title: "Ordenación mediante PIGA",
    text: "La ampliación se tramita con convenios, cesiones y empalmes a El Espartal III y Acampo Marqués, no como una actuación aislada.",
    basis: "Orden FOM/1040/2025 (Boletín Oficial de Aragón, BOA, nº 163, 25/08/2025); ámbito de 1.285.491 m² y aprobación definitiva parcial.",
  },
  {
    axis: "Económico", side: "neg", title: "Un tercio de Aragón en un polígono",
    text: "3.279,97 GWh/año equivalen a ~937.000 hogares [est] y condicionan la planificación eléctrica de toda la comunidad autónoma.",
    basis: "Autorización Ambiental Integrada (AAI), págs. 30, 47–51 frente a los 10.659 GWh de demanda de Aragón en 2025; los refuerzos de red no se cuantifican en la resolución.",
  },
  {
    axis: "Ambiental", side: "neg", title: "Huella actual de 1.842.326 tCO₂e/año",
    text: "Antes de 2030 la huella de alcance 1+2 equivale al 14,4 % de las emisiones de Aragón de 2022, no al 4 % que se cita para el escenario posterior.",
    basis: "Calculadora del Ministerio para la Transición Ecológica y el Reto Demográfico (MITECO) v.28 y Autorización Ambiental Integrada (AAI), pág. 30; el 4 % y 526.574 toneladas de CO₂ equivalente (tCO₂e) al año corresponden al mix renovable de 2030.",
  },
  {
    axis: "Ambiental", side: "neg", title: "184 focos, aire y ruido",
    text: "Generadores con chimeneas de 15 m y dos juegos de límites acústicos (75/65 frente a 65/55 dB(A)) tensionan el aire y la acústica del entorno.",
    basis: "Anexos II.B, III y IV de la Autorización Ambiental Integrada (AAI); modelización con el modelo de dispersión atmosférica (CALPUFF) de 4 escenarios más el sinérgico con El Burgo de Ebro y estación de Alagón.",
  },
  {
    axis: "Social", side: "neg", title: "Contrapartes no fiadas",
    text: "El empleo indirecto se declara no fiado por el propio expediente y el efecto «positivo» es una valoración del Estudio de Impacto Ambiental (EsIA), no un compromiso contractual.",
    basis: "Autorización Ambiental Integrada (AAI), pág. 5 y págs. 24–33; la inversión de 36.700 M€ [est] del programa Aragón no está autorizada en esta AAI.",
  },
  {
    axis: "Territorial", side: "neg", title: "Infraestructura crítica concentrada",
    text: "Dos subestaciones propias, 184 generadores y las líneas de 15 kV concentran la infraestructura eléctrica crítica en La Cartuja Baja.",
    basis: "Plan de Interés General de Aragón (PIGA) y Autorización Ambiental Integrada (AAI), págs. 47–51; dependencia de Montetorrero a 132/220 kV y de la malla eléctrica de la Comarca Central.",
  },
  {
    axis: "Gobernanza", side: "neg", title: "Discrepancias y compromiso sin acuerdos de compraventa de energía (PPA)",
    text: "118 frente a 184 generadores y 498,76 frente a 488,56 MWe conviven en el expediente, y el 100 % renovable de 2030 no se apoya en acuerdos de compraventa de energía (PPA).",
    basis: "Autorización Ambiental Integrada (AAI), págs. 51, 71–72, catálogo y dataset.json; condición 1.8 del condicionado de la Declaración de Impacto Ambiental (DIA) sin acuerdos de compraventa de energía (PPA) publicados.",
  },
];

function EnergyCompactView({ sub, focusCardId }: { sub: Subsection; focusCardId: string | null }) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleSelect = (stage: string) => {
    if (!["E1", "E2", "E3", "E4"].includes(stage)) return;
    setSelectedCard(stage);
    document.getElementById(`energy-card-${stage}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <header className="section-head water-title">
        <h2>Sistema eléctrico del campus</h2>
      </header>

      <div className="water-figure">
        <EnergyProcessFigure currentId={sub.id} onSelect={handleSelect} />
      </div>

      <section className="water-cards" aria-label="Tarjetas de los sistemas del componente energía">
        {ENERGY_CARDS.map((card) => (
          <article
            className={`water-card ${selectedCard === card.stage || focusCardId === `energy-card-${card.stage}` ? "selected" : ""}`}
            id={`energy-card-${card.stage}`}
            key={card.stage}
            style={{ "--card-accent": card.accent } as React.CSSProperties}
          >
            <div className="water-card-head">
              <ShapeGlyph shape={card.shape} size={21} color="currentColor" />
              <h3>{card.title}</h3>
            </div>
            <p className="water-card-blurb">{card.blurb}</p>
            <div className="water-card-stats">
              {card.stats.map((s) => (
                <div className="water-stat" key={s.title}>
                  <span className="water-stat-title">{s.title}</span>
                  <span className="water-stat-value">{s.value}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="water-impacts" aria-label="Impactos y contrapesos del componente energía">
        <h3>Impactos y contrapesos</h3>
        <p className="water-impacts-lead">Cómo afecta esta megaobra a Aragón en los ejes ambiental, social, económico, territorial y de gobernanza, con su fundamento en el expediente.</p>
        <div className="water-impact-grid">
          {(["pos", "neg"] as const).map((side) => (
            <div key={side}>
              <h4 className={side}>{side === "pos" ? "Impactos positivos" : "Impactos negativos y riesgos"}</h4>
              <div className="axis-list">
                {ENERGY_AXIS_IMPACTS.filter((i) => i.side === side).map((i) => (
                  <article className={`axis-impact ${side}`} key={i.title}>
                    <span className="axis-badge">{i.axis}</span>
                    <h5>{i.title}</h5>
                    <p className="axis-text">{i.text}</p>
                    <p className="axis-basis">{i.basis}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const CAMPUS_CARDS: {
  stage: string;
  title: string;
  blurb: string;
  accent: string;
  shape: ShapeKey;
  stats: { title: string; value: string }[];
}[] = [
  {
    stage: "C1",
    title: "Las 7 naves",
    accent: "#a78bfa",
    shape: "building",
    blurb: "Siete naves A–G —seis grandes y la pequeña B, con G como la mayor— concentran 151.835 m² construidos dentro de una parcela de 167.035 m²; los otros 15.200 m² son viales y aceras. Esa baja ocupación humana explica las 252 plazas para 210 trabajadores en tres turnos y el edificio de control con presencia 24/7/365 que vigila el conjunto.",
    stats: [
      { title: "Naves de datos", value: "7 (6 grandes + 1 pequeña)" },
      { title: "Construcciones", value: "151.835 m²" },
      { title: "Parcela", value: "167.035 m²" },
      { title: "Pavimento", value: "15.200 m²" },
      { title: "Trabajadores", value: "210 · 3 turnos" },
      { title: "Aparcamiento", value: "252 plazas" },
      { title: "Edificio de control", value: "24/7/365" },
      { title: "Consumo autorizado", value: "3.279,97 GWh/año" },
    ],
  },
  {
    stage: "C2",
    title: "Interior de una nave de datos",
    accent: "#17a398",
    shape: "gear",
    blurb: "El data hall con racks y baterías de litio se flanquea con unidades de tratamiento de aire (AHU) a ambos lados como envolvente térmica, mientras los cuartos eléctricos guardan las baterías de ácido-plomo del sistema de alimentación ininterrumpida (SAI). El enfriamiento libre (free cooling) basta casi todo el año: solo al superar 29,4 °C entran los paneles evaporativos de cinco ciclos.",
    stats: [
      { title: "Sala de datos", value: "Racks con baterías de litio" },
      { title: "Envolvente térmica", value: "Unidades de tratamiento de aire (AHU) a ambos lados" },
      { title: "Continuidad", value: "Sistema de alimentación ininterrumpida (SAI) con ácido-plomo" },
      { title: "Climatización", value: "Enfriamiento libre (free cooling)" },
      { title: "Umbral", value: "29,4 °C" },
      { title: "Refuerzo térmico", value: "Paneles evaporativos · 5 ciclos" },
      { title: "Sala auxiliar", value: "Baterías de repuesto" },
    ],
  },
  {
    stage: "C3",
    title: "Perímetro de cada nave",
    accent: "#e07b39",
    shape: "alert",
    blurb: "Si cae la red pública, 27 grupos electrógenos por nave (26 tipo 1 y 1 tipo 3, 72,8 MWe) sostienen la carga; por eso cada nave lleva su zona vallada, depósitos propios y una chimenea de 15 m. Los depósitos combinan 18 m³ / 5 m³ por grupo con 3 × 677 m³ / 3 × 381 m³ y se protegen con contención al 110 % y detección de fugas.",
    stats: [
      { title: "Grupos por nave", value: "27 (26 tipo 1 + 1 tipo 3)" },
      { title: "Potencia por nave", value: "72,8 MWe" },
      { title: "Chimenea", value: "15 m × 0,6 m" },
      { title: "Depósitos por grupo", value: "18 m³ / 5 m³" },
      { title: "Depósitos adicionales", value: "3 × 677 m³ / 3 × 381 m³" },
      { title: "Contención", value: "110 % y detección de fugas" },
      { title: "Depósitos por nave", value: "5 en nave grande · 3 en B" },
      { title: "Altura de chimeneas", value: "15 m" },
    ],
  },
  {
    stage: "C4",
    title: "Infraestructura común del campus",
    accent: "#3b9fe8",
    shape: "pipe",
    blurb: "Cinco servicios compartidos evitan duplicar acometidas: dos subestaciones transforman y reparten la energía de red, la Planta de Tratamiento de Agua (PTA) lleva dos grupos tipo 3, dos reservorios suman 142.540 m³ de agua bruta y la captación del Canal Imperial de Aragón alimenta la refrigeración de las naves, junto a la red de aparcamiento.",
    stats: [
      { title: "Subestaciones eléctricas", value: "2" },
      { title: "Planta de Tratamiento de Agua", value: "PTA · 2 grupos tipo 3" },
      { title: "Reservorios de agua bruta", value: "2 · 142.540 m³" },
      { title: "Captación", value: "Canal Imperial de Aragón" },
      { title: "Distribución", value: "Agua de refrigeración a las naves" },
      { title: "Red de aparcamiento", value: "252 plazas" },
    ],
  },
];

const CAMPUS_AXIS_IMPACTS: WaterAxisImpact[] = [
  {
    axis: "Económico", side: "pos", title: "Edificabilidad no agotada",
    text: "La Autorización Ambiental Integrada (AAI) autoriza 195.000,00 m² de edificabilidad y el proyecto construye 151.835 m², por debajo del techo urbanístico.",
    basis: "DOC-A p.41; 151.835 m² de construcciones más 15.200 m² de pavimento cuadran con los 167.035 m² de parcela ocupada.",
  },
  {
    axis: "Social", side: "pos", title: "Aparcamiento interior",
    text: "252 plazas para 210 trabajadores evitan ocupar viario público y responden al módulo especial del Plan de Interés General de Aragón (PIGA) por la escasa presencia de personal.",
    basis: "DOC-A p.11 y DOC-B pp.17, 107: 1,2 plazas por trabajador (210 × 1,2 = 252, derivado); máximo de 350 admitido por el informe de compatibilidad urbanística.",
  },
  {
    axis: "Ambiental", side: "pos", title: "Enfriamiento libre la mayor parte del año",
    text: "El campus funciona en enfriamiento libre (free cooling) casi todo el año y solo activa paneles evaporativos de 5 ciclos por encima de 29,4 °C.",
    basis: "Autorización Ambiental Integrada (AAI), pág. 43; el umbral de refrigeración de 29,4 °C es distinto del de 29 °C que define el periodo de vertido de mayo a septiembre (AAI pág. 59).",
  },
  {
    axis: "Gobernanza", side: "pos", title: "Trazabilidad del reparto de suelo",
    text: "La suma de construcciones y pavimento y la de cesiones del convenio cuadran exactamente con el ámbito sectorial.",
    basis: "DOC-A p.41 y Orden FOM/1040/2025 (Boletín Oficial de Aragón, BOA, nº 163, 25/08/2025); ámbito de 1.285.491 m² con aprobación definitiva parcial.",
  },
  {
    axis: "Territorial", side: "pos", title: "Servicios concentrados en parcela",
    text: "Dos subestaciones, la Planta de Tratamiento de Agua (PTA), dos reservorios y el edificio de control reúnen la infraestructura crítica en un único ámbito ordenado.",
    basis: "Condicionado 2.1 (DOC-A pp.41–43): siete naves A–G, dos archivos, un edificio de control, una Planta de Tratamiento de Agua (PTA), una garita, dos subestaciones y dos reservorios.",
  },
  {
    axis: "Cultural", side: "pos", title: "Vigilancia del patrimonio hidráulico",
    text: "El carácter de Bien de Interés Cultural (BIC) del Canal Imperial de Aragón obliga a seguimiento arqueológico continuo en las zanjas del ramal de 4,6 km.",
    basis: "Resolución hidráulica de 10/10/2025 y condicionado de la Declaración de Impacto Ambiental (DIA); perímetro de protección de 3 m.",
  },
  {
    axis: "Ambiental", side: "neg", title: "Transformación permanente del suelo",
    text: "151.835 m² de construcciones y 15.200 m² de pavimento transforman de forma permanente suelo rústico agrícola antes ocupado por pivots de riego.",
    basis: "DOC-A pp.22–24; el Estudio de Impacto Ambiental (EsIA) valora el impacto sobre el suelo como significativo moderado y exige reposición 1:1 de Hábitats de Interés Comunitario (HIC).",
  },
  {
    axis: "Social", side: "neg", title: "Densidad de empleo mínima",
    text: "210 trabajadores para 151.835 m² construidos dejan una densidad derivada de ~0,13 trabajadores por 1.000 m², y el empleo indirecto no está fiado.",
    basis: "Autorización Ambiental Integrada (AAI), pág. 5, y Plan de Interés General de Aragón (PIGA) (p.~1930): «presencia escasa de personal en comparación con la superficie ocupada»; el efecto socioeconómico se declara «positivo» sin cuantificar.",
  },
  {
    axis: "Económico", side: "neg", title: "Un tercio de la demanda eléctrica en un polígono",
    text: "3.279,97 GWh/año equivalen al 30,8 % de los 10.659 GWh que consumió Aragón en 2025, concentrados en una sola parcela.",
    basis: "Autorización Ambiental Integrada (AAI), págs. 30, 47–51; ~937.000 hogares [est] y refuerzos de red no cuantificados en la resolución.",
  },
  {
    axis: "Territorial", side: "neg", title: "Superficies sin conciliar",
    text: "Las superficies por edificio del modelo 3D suman 128.402 m² [est] frente a los 151.835 m² oficiales: 23.433 m² sin explicar.",
    basis: "campos.json y módulo 02 de validación; las alturas de 15, 10, 8 y 12 m son [est] y la altura de las torres no es la altura real del edificio.",
  },
  {
    axis: "Gobernanza", side: "neg", title: "Discrepancia de generadores",
    text: "El condicionado 2.1 declara 184 grupos electrógenos mientras los módulos de validación y el staging registran 118.",
    basis: "DOC-A p.41 y discrepancias del capítulo 17; el esquema del campus habla de 27 grupos por nave (26 tipo 1 + 1 tipo 3), 72,8 MWe por nave.",
  },
  {
    axis: "Ambiental", side: "neg", title: "Presión estival sobre el regadío",
    text: "La captación para refrigeración se concentra en junio–agosto, coincidiendo con el máximo estrés hídrico estival y la campaña de riego.",
    basis: "Autorización Ambiental Integrada (AAI), pág. 45: 40.939 m³ en junio y 81.879 m³ en julio y agosto; alegaciones sobre estrés hídrico y competencia con agricultura y ganadería.",
  },
];

function CampusCompactView({ focusCardId }: { focusCardId: string | null }) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleSelect = (stage: string) => {
    if (!["C1", "C2", "C3", "C4"].includes(stage)) return;
    setSelectedCard(stage);
    document.getElementById(`campus-card-${stage}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <header className="section-head water-title">
        <h2>Infraestructura de las 7 naves de datos</h2>
      </header>

      <div className="water-figure">
        <CampusProcessFigure onSelect={handleSelect} />
      </div>

      <section className="water-cards" aria-label="Tarjetas de la infraestructura del campus">
        {CAMPUS_CARDS.map((card) => (
          <article
            className={`water-card ${selectedCard === card.stage || focusCardId === `campus-card-${card.stage}` ? "selected" : ""}`}
            id={`campus-card-${card.stage}`}
            key={card.stage}
            style={{ "--card-accent": card.accent } as React.CSSProperties}
          >
            <div className="water-card-head">
              <ShapeGlyph shape={card.shape} size={21} color="currentColor" />
              <h3>{card.title}</h3>
            </div>
            <p className="water-card-blurb">{card.blurb}</p>
            <div className="water-card-stats">
              {card.stats.map((s) => (
                <div className="water-stat" key={s.title}>
                  <span className="water-stat-title">{s.title}</span>
                  <span className="water-stat-value">{s.value}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="water-impacts" aria-label="Impactos y contrapesos del campus">
        <h3>Impactos y contrapesos</h3>
        <p className="water-impacts-lead">Cómo afecta esta megaobra a Aragón en los ejes ambiental, social, económico, cultural, territorial y de gobernanza, con su fundamento en el expediente.</p>
        <div className="water-impact-grid">
          {(["pos", "neg"] as const).map((side) => (
            <div key={side}>
              <h4 className={side}>{side === "pos" ? "Impactos positivos" : "Impactos negativos y riesgos"}</h4>
              <div className="axis-list">
                {CAMPUS_AXIS_IMPACTS.filter((i) => i.side === side).map((i) => (
                  <article className={`axis-impact ${side}`} key={i.title}>
                    <span className="axis-badge">{i.axis}</span>
                    <h5>{i.title}</h5>
                    <p className="axis-text">{i.text}</p>
                    <p className="axis-basis">{i.basis}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ConventionsView({ onClose, chapterCount }: { onClose: () => void; chapterCount: number }) {
  const usedFigures = useMemo(() => {
    const keys = Array.from(new Set(FLAT.map((f) => f.sub.figure)));
    return keys.sort((a, b) => getFigureInfo(a).name.localeCompare(getFigureInfo(b).name));
  }, []);

  return (
    <>
      <div className="crumbs">
        <span className="crumb-chapter">Convenciones de lectura</span>
        <span className="sep">/</span>
        <span>Tres capítulos: figura, datos e impactos</span>
      </div>

      <div className="conv-hero">
        <span className="kicker">
          <ShapeGlyph shape="gear" size={18} color="currentColor" />
          Convenciones
        </span>
        <h2>Cómo se lee este dashboard</h2>
        <p>
          El dashboard tiene <strong>tres capítulos</strong> —Campus, Agua y Energía— y todos se leen igual: un título,
          <strong> una sola figura dinámica</strong>, tarjetas con los datos del proceso y un bloque de impactos
          positivos y negativos por eje. La forma que acompaña a cada dato identifica el tipo de información; ningún
          texto, dato o nombre se dibuja sobre la figura: todo vive en las tarjetas y en los paneles
          <strong> fuera del dibujo</strong>, de modo que nada se sobrepone ni queda oculto tras los sólidos.
        </p>
        <p>
          Las figuras siguen las reglas de Anatomy: una sola cámara isométrica, sólidos pintados en cuatro tonos,
          <strong> un único acento iluminado</strong>, líneas que terminan en una cara y números verdaderos que salen
          del mismo modelo que mueve las piezas. El número de figura, el título, la pista y la lectura viva se
          sitúan en las cuatro esquinas de la tarjeta. El elemento dinámico cambia con el capítulo: el dato en el
          Campus, el agua en Agua y la energía en Energía.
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
          <span className="panel-note">{usedFigures.length} registros de figura · {chapterCount} capítulos · una figura dinámica por capítulo</span>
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
              El acento cambia con cada capítulo. La lectura viva de la esquina de la tarjeta sale del mismo modelo
              que mueve la figura, y el color de cada flujo indica qué se está moviendo: el dato, el agua o la energía.
            </p>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>4 · Evaluación de correspondencia: piezas del agua</h3>
          <span className="panel-note">
            {FLAT.filter((f) => isWaterFigure(f.sub.figure)).length} piezas · 6 tarjetas · 1 rama de salmuera · diagrama 01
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
                    {f.sub.id === "tratamiento-planta-pta" ? "Pieza de la PTA · pasos internos en la tarjeta" : "Pieza de la figura única"} · {info.machine} · {f.chapter.title}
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
              <div className="eval-detail">Forma naranja que sale de la pieza de «Ósmosis inversa» · cadena hasta el Río Ebro · Evacuación</div>
            </div>
            <span className="eval-verdict">Corresponde</span>
          </div>
        </div>
      </section>

      <nav className="subnav">
        <button className="subnav-btn" onClick={onClose}>
          <span className="subnav-dir">← Volver</span>
          <span className="subnav-title">Al capítulo activo</span>
        </button>
        <div className="subnav-center">
          <span className="subnav-progress">
            {chapterCount} capítulos · {STATS.dataRows} datos · {STATS.highlights} aspectos destacados ·{" "}
            {STATS.impacts} impactos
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

interface SidebarEntry {
  key: string;
  num: string;
  label: string;
  count: number;
  accent: string;
  shape: ShapeKey;
  compact: boolean;
  start: number;
  active: boolean;
  chapter?: Chapter;
  chapterIdx?: number;
}

function cardIdFor(f: LocatedSubsection): string {
  const { chapter, sub } = f;
  if (chapter.id === "campus") return `campus-card-${["C1", "C2", "C3", "C4"][f.subIdx] ?? "C1"}`;
  if (WATER_NS.includes(chapter.n)) return `water-card-${WATER_CARD_BY_SUB.get(sub.id) ?? "06"}`;
  const energyStage: Record<string, string> = { "11": "E1", "12": "E2", "13": "E3", "14": "E4" };
  return `energy-card-${energyStage[sub.n.split(".")[0]] ?? "E1"}`;
}

function resultSource(f: LocatedSubsection, q: string): string {
  const rows = f.sub.data;
  const hit = rows.find((d) => `${d.k} ${d.v}`.toLowerCase().includes(q)) ?? rows.find((d) => d.ref) ?? rows[0];
  if (!hit) return f.sub.fuentes;
  return [hit.k, hit.v, hit.ref ? `Fuente: ${hit.ref}` : null].filter(Boolean).join(" · ");
}

export default function Dashboard() {
  const [flatIdx, setFlatIdx] = useState(0);
  const [view, setView] = useState<View>("dashboard");
  const [expanded, setExpanded] = useState<string>(CHAPTERS[0].id);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusCard, setFocusCard] = useState<string | null>(null);
  const focusCardRef = useRef<string | null>(null);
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
    else if (params.get("view") === "campus") setFlatIdx(CAMPUS_START);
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
    if (focusCardRef.current) {
      focusCardRef.current = null;
      return;
    }
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [flatIdx, view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        setFocusCard(null);
        setFlatIdx((v) => Math.min(v + 1, FLAT.length - 1));
        e.preventDefault();
      } else if (e.key === "ArrowLeft") {
        setFocusCard(null);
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
      setFocusCard(null);
      setFlatIdx(idx);
      setView("dashboard");
      setMobileOpen(false);
      setQuery("");
    }
  };

  const goToResult = (f: LocatedSubsection) => {
    goTo(f.chapterIdx, f.subIdx);
    const id = cardIdFor(f);
    setFocusCard(id);
    focusCardRef.current = id;
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 220);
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

  const sidebarEntries: SidebarEntry[] = [
    {
      key: "campus", num: "01", label: "Campus · Centro de datos CAR (ZAZ102)",
      count: 4, accent: "#a78bfa", shape: "building", compact: true,
      start: CAMPUS_START, active: view === "dashboard" && current.chapter.id === "campus",
    },
    {
      key: "agua", num: "02", label: "Planta de tratamiento de agua",
      count: 5, accent: "#3b9fe8", shape: "drop", compact: true,
      start: WATER_START, active: view === "dashboard" && WATER_NS.includes(current.chapter.n),
    },
    {
      key: "energia", num: "03", label: "Sistema eléctrico del campus",
      count: 4, accent: "#fbbf24", shape: "bolt", compact: true,
      start: ENERGY_START, active: view === "dashboard" && ENERGY_NS.includes(current.chapter.n),
    },
    ...SIDEBAR_TERRITORY.map((c) => ({
      key: c.id,
      num: String(SIDEBAR_TERRITORY.indexOf(c) + 4).padStart(2, "0"),
      label: c.title,
      count: c.subsections.length,
      accent: c.accent,
      shape: c.shape,
      compact: false,
      start: -1,
      active: view === "dashboard" && current.chapterIdx === CHAPTERS.indexOf(c),
      chapter: c,
      chapterIdx: CHAPTERS.indexOf(c),
    })),
  ];

  return (
    <div className="shell" style={{ "--accent": chapter.accent } as React.CSSProperties}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <ShapeGlyph shape={chapter.shape} size={28} color="currentColor" />
          </span>
          <div>
            <h1>
              Centro de almacenamiento de datos (CAR) <span>· La Cartuja Baja, Zaragoza</span>
            </h1>
            <p className="brand-sub">
              Análisis del Estudio de impactos ambientales, socioeconómicos, urbanísticos y culturales
            </p>
          </div>
        </div>
        <div className="topbar-right">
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
            <p className="sidebar-title">Capítulos</p>
            <p className="sidebar-count">
              Principales elementos analizados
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
                  onClick={() => goToResult(r)}
                  title="Ir a la tarjeta que contiene este dato"
                >
                  <span className="sub-n">{r.sub.n}</span>
                  <span>
                    <span className="result-chapter">{r.chapter.title}</span>
                    <br />
                    <span className="result-title">{r.sub.title}</span>
                    <span className="result-source">{resultSource(r, query.trim().toLowerCase())}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="chapter-list">
              {sidebarEntries.map((e) => (
                <div
                  className="chapter-block"
                  key={e.key}
                  style={{ "--chapter-accent": e.accent } as React.CSSProperties}
                >
                  <button
                    className={`chapter-btn ${e.active ? "active" : ""}`}
                    onClick={() => {
                      setFocusCard(null);
                      setExpanded(e.key);
                      setFlatIdx(
                        e.compact
                          ? e.start
                          : FLAT.findIndex((f) => f.chapterIdx === e.chapterIdx && f.subIdx === 0),
                      );
                      setView("dashboard");
                      setMobileOpen(false);
                      setQuery("");
                    }}
                    aria-expanded={!e.compact && expanded === e.key}
                  >
                    <span className="chapter-num">{e.num}</span>
                    <ShapeGlyph shape={e.shape} size={19} color="currentColor" />
                    <span className="chapter-label">{e.label}</span>
                    <span className="chapter-count">{e.count}</span>
                  </button>
                  {!e.compact && expanded === e.key && (
                    <div className="sub-list">
                      {e.chapter?.subsections.map((s, si) => (
                        <button
                          key={s.id}
                          className={`sub-btn ${
                            view === "dashboard" && current.chapterIdx === e.chapterIdx && current.subIdx === si ? "active" : ""
                          }`}
                          onClick={() => goTo(e.chapterIdx ?? 0, si)}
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
              ))}
            </div>
          )}
        </aside>

        <main className="content" ref={contentRef}>
          <div className="content-inner">
            {view === "conventions" ? (
              <ConventionsView onClose={() => setView("dashboard")} chapterCount={sidebarEntries.length} />
            ) : chapter.id === "campus" ? (
              <CampusCompactView focusCardId={focusCard} />
            ) : WATER_NS.includes(chapter.n) ? (
              <WaterCompactView sub={sub} focusCardId={focusCard} />
            ) : ENERGY_NS.includes(chapter.n) ? (
              <EnergyCompactView sub={sub} focusCardId={focusCard} />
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
