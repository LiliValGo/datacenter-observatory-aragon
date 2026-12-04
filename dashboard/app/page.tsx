"use client";

import React, { useEffect, useState } from "react";

/* ————————————————— Capítulos por tipo de impacto —————————————————
   Datos: solo AAI (Resolución Inaga 10/07/2026) + derivados etiquetados "est."
   Sin prensa, sin cronología. */

type DataRow = { k: string; v: string; src?: "aai" | "est" };
type Impact = { pos?: string[]; neg?: string[] };

const CHAPTERS: {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  intro: string;
  figure?: string;
  data: DataRow[];
  impacts: Impact;
  nota: string;
}[] = [
  {
    id: "obra-civil",
    tab: "01 · Edificios",
    title: "Las plantas del campus",
    subtitle: "Qué se construye y qué suelo consume",
    intro:
      "El volumen construido y el suelo transformado son los impactos primarios: todo lo demás (agua, energía, biodiversidad) se deriva de esta huella física. Las cifras provienen de la ficha de instalación autorizada.",
    figure: "/iso/campus.html",
    data: [
      { k: "Parcela ocupada (Acampo Arpal)", v: "167.035 m²", src: "aai" },
      { k: "Construcciones principales", v: "151.835 m²", src: "aai" },
      { k: "Pavimento de viales y aceras", v: "15.200 m²", src: "aai" },
      { k: "Ámbito del conjunto (ordenación)", v: "1.285.491 m²", src: "aai" },
      { k: "Naves de datos", v: "7 × una planta (6 grandes + 1 menor)", src: "aai" },
      { k: "Residuos no peligrosos en operación", v: "0,98 t/año", src: "aai" },
    ],
    impacts: {
      neg: [
        "Suelo rústico agrícola permanente transformado en aeropuerto industrial (~3/4 de la parcela eran pivots de riego).",
        "Afección moderada/significativa sobre suelo en construcción: despeje, desbroce y pérdida de hábitat (AAI, pág. 39).",
        "Seguimiento arqueológico obligatorio permanente durante el movimiento de tierras (Canal Imperial, BIC).",
      ],
      pos: [
        "Consolidación urbana de una actividad industrial planificada dentro de un ámbito PIGA (no dispersión).",
        "Capa superior del suelo de los hábitats se retira y reutiliza en la urbanización (medida correctora AAI).",
        "Reposición 1:1 de los hábitats prioritarios afectados (1520* y 6220*)",
      ],
    },
    nota: "Medidas por edificio: inferidas de la volumetría autorizada (la AAI no publica planos).",
  },
  {
    id: "agua",
    tab: "02 · Agua",
    title: "El viaje del agua",
    subtitle: "Del Canal Imperial a las naves — con 13 gestos hídricos",
    intro:
      "Cuatro fuentes alimentan una cadena de tratamiento completa y dos vertidos controlados. El consumo evaporativo solo se activa cuando la temperatura supera 29,4 °C; el resto del año la refrigeración es con aire. Las dos tomas (canal + reserva municipal) pueden derrochar caudal sin exceder techos Tasados.",
    figure: "/iso/agua.html",
    data: [
      { k: "Fuente principal · Canal Imperial", v: "204.697 m³/a · máx 23,6 l/s", src: "aai" },
      { k: "Fuente reserva · Ayto. Zaragoza", v: "máx 11,5 l/s", src: "aai" },
      { k: "Pluviales aprovechadas", v: "137.290 m³/a", src: "aai" },
      { k: "Purgas devueltas al sistema", v: "47.925 m³/a (5 ciclos)", src: "aai" },
      { k: "Red doméstica (sanitario + PCI)", v: "5.310 m³/a · máx 4,3 l/s", src: "aai" },
      { k: "Cadena de tratamiento", v: "clarificación → UF → osmosis inversa", src: "aai" },
      { k: "Balsa de regulación", v: "190.297 m³", src: "aai" },
      { k: "Reservorios en planta", v: "2 × ~71.270 m³ total", src: "aai" },
      { k: "Parque de tanques OI", v: "11.555 m³ (5 × 2.311)", src: "aai" },
      { k: "Belly tanks de naves", v: "19 tanques · 13.229 m³", src: "aai" },
      { k: "Química anual (bisulfito)", v: "6.296 kg + antiincrustante 4.098 kg", src: "aai" },
      { k: "Vertido de salmuera", v: "Barranco de Las Casetas (CHE favorable)", src: "aai" },
      { k: "Cláusula", v: "Concesión riego Forestalia: NO concedida aún", src: "aai" },
    ],
    impacts: {
      neg: [
        "204.697 m³/año nuevos sobre la red de Empresarium: puede haber ligera pérdida de presión en algunos puntos (informe municipal, pág. 10).",
        "Toma anual mayor que la capacidad de la propia balsa: obliga a reposiciones continuas del caudal del Canal.",
        "Concesión de riego como fuente secundaria SIN resolver por CHE — el proyecto queda solo con la red municipal como principal.",
        "En episodios de sequía: competencia por caudales con el riego agrícola aguas abajo (riesgo señalado por ecologistas en alegaciones).",
      ],
      pos: [
        "Caudales tasados por válvula reguladora: la AAI garantiza el nivel de servicio de la red municipal.",
        "Balsa propia evita pedir agua extra al sistema municipal en punta.",
        "Control bimestral del vertido y prohibición expresa de vertidos sin autorización (cond. CHE).",
      ],
    },
    nota: "Contadores y tasa anual de agua: obligatorios por el condicionado 2.2 de la AAI.",
  },
  {
    id: "energia",
    tab: "03 · Energía",
    title: "3.279,97 GWh y sus lámparas",
    subtitle: "Red pública, solar flotante y respaldo diésel",
    intro:
      "Es la cifra que reordena el sistema eléctrico regional: el consumo autorizado del campus equivale a ~un tercio de toda la demanda eléctrica de Aragón. Contra esa carga, la planta fotovoltaica flotante es ornamenta: cubre una fracción marginal del consumo.",
    figure: "/iso/energia.html",
    data: [
      { k: "Consumo eléctrico autorizado", v: "3.279,97 GWh/año", src: "aai" },
      { k: "≈ % de la demanda de Aragón (2025)", v: "30,8% (demanda: 10.659 GWh)", src: "est" },
      { k: "Hogares equivalentes (3,5 MWh/hogar)", v: "~937.000 hogares", src: "est" },
      { k: "Huella de carbono alcance 1+2 (actual)", v: "1.842.326 tCO₂e/año", src: "aai" },
      { k: "Huella con mix 100% renovable 2030", v: "526.574 tCO₂e/año (4% de Aragón)", src: "aai" },
      { k: "FV flotante", v: "5.750 kWp · 11.656 módulos", src: "aai" },
      { k: "Generadores de respaldo", v: "498,76 MWe · 118 grupos diésel", src: "aai" },
      { k: "Compromiso energía renovable", v: "100% en 2030 (cond. 1.8)", src: "aai" },
    ],
    impacts: {
      neg: [
        "1.842.326 tCO₂e/año hoy: aproximadamente el doble de todas las emisiones anuales de Aragon según el propio EsIA — el compromiso 2030 la reduce pero no la anula.",
        "Consumo equivalente a ~937.000 hogares (est.): la carga redimensiona la planificación eléctrica regional.",
        "118 grupos diésel de respaldo: riesgo de emisiones puntuales (NO₂) alto solo en emergencias (escenario 4, controlado).",
        "Ruido continuo 24/7: objetivo acústico 65 dBA nocturno, respetado según modelo pero permanente.",
      ],
      pos: [
        "Compromiso 2030: 100% renovable (cond. 1.8 de la AAI) — reduce la huella a 526.574 tCO₂e (−71%).",
        "Planta flotante de autoconsumo (5.750 kWp) sin ocupar suelo adicional.",
        "Subestaciones nuevas reforzarán la malla eléctrica de la Comarca Central.",
        "Censo anual de avifauna y protección de la alondra ricotí en el seguimiento ambiental.",
      ],
    },
    nota: "Huella de carbono calculada por el promotor con la Calculadora MITECO v.28 (alcance 1+2, pág. 30 de la AAI). El factor de mix más conservador de 2023: 0,26.",
  },
  {
    id: "socio",
    tab: "04 · Impacto agrupado",
    title: "Impacto socioeconómico generalizado",
    subtitle: "Cómo se reparte entre territorio, economía y biodiversidad",
    intro:
      "La AAI no desglosa impactos por edificio: el cuadro agrupa los efectos observados del conjunto de la construcción en una interpretación social, económica y ambiental por entidad.",
    data: [
      { k: "Empleo directo declarado", v: "210 fijos · 3 turnos 24×365", src: "aai" },
      { k: "Proporción de personal", v: "~0,13 trabajadores / 1.000 m² construidos", src: "est" },
      { k: "Inversión del proyecto", v: "no autorizada en esta AAI (36.700 M€ para el programa Aragón)", src: "est" },
      { k: "Empleo indirecto/informado", v: "No fiado por el propio expediente (pág. 5)", src: "aai" },
    ],
    impacts: {
      neg: [
        "Empleo directo de baja densidad frente al gran consumo de suelo y energía justificado por el propio PIGA: «presencia escasa de personal en comparación con la superficie ocupada.»",
        "Suelo rústico no sustituido en la balanza socioeconómica: el coste lo absorbe el paisaje agrario (agrosistemas de calidad media–baja) y el sistema hídrico.",
        "Riesgo de percepción NIMBY: el proyecto afecta la vida diaria sin réplica de los beneficios (empleos limitados, inversión foránea no local).",
      ],
      pos: [
        "Empleo estable y cualificado (210 personas, 30 por nave, 24×365).",
        "El propio expediente declara el efecto sobre el medio socioeconómico como previsible «positivo» (pág. 30).",
        "Alta demanda de servicios locales: seguridad, mantenimiento, consumo diario en el ecosistema Empresarium/Cartuja.",
        "Programa de conservación de la alondra ricotí + censos anuales de avifauna + quirópteros como compensación (RN2000).",
      ],
    },
    nota: "La inversión del programa es una cifra de proceso (DIGA), no se reevalúa por unidad — etiquetada est. por derivación documental.",
  },
];

const SRC_TAG: Record<string, { text: string; cls: string }> = {
  aai: { text: "AAI oficial", cls: "bg-emerald-500/12 text-emerald-300 border-emerald-500/30" },
  est: { text: "est.", cls: "bg-amber-500/12 text-amber-300 border-amber-500/30" },
};

function ImpactList({ items, kind }: { items: string[]; kind: "pos" | "neg" }) {
  const isPos = kind === "pos";
  return (
    <div>
      <p className={`mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${isPos ? "text-emerald-300" : "text-rose-300"}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${isPos ? "bg-emerald-400" : "bg-rose-400"}`} />
        {isPos ? "Impactos positivos" : "Impactos negativos"}
      </p>
      <ul className="space-y-1.5">
        {items.map((t, i) => (
          <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed text-slate-300">
            <span className={`mt-[7px] h-1 w-1 shrink-0 rounded-full ${isPos ? "bg-emerald-400/70" : "bg-rose-400/70"}`} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ImpactViewer() {
  const [idx, setIdx] = useState(0);
  const ch = CHAPTERS[idx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIdx((v) => Math.min(v + 1, CHAPTERS.length - 1));
      if (e.key === "ArrowLeft") setIdx((v) => Math.max(v - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-h-screen bg-[#0b0f14] text-slate-100 antialiased">
      {/* Header compacto */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f14]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-amber-400/90">
              Observatorio independiente
            </p>
            <h1 className="truncate text-[15px] font-semibold">
              Centro de datos CAR — edificios — Zaragoza
            </h1>
          </div>
          <p className="hidden shrink-0 text-right text-[10px] leading-tight text-slate-500 sm:block">
            Resolución Inaga 10/07/2026<br />
            exp. 500301/02/2024/12133
          </p>
        </div>
        {/* Tabs de capítulos */}
        <nav className="mx-auto flex max-w-[1360px] gap-1 overflow-x-auto px-5 pb-2" role="tablist">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                i === idx
                  ? "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
              }`}
            >
              {c.tab}
            </button>
          ))}
        </nav>
      </header>

      {/* Cuerpo del capítulo */}
      <div className="mx-auto max-w-[1360px] px-5 py-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Figura isométrica (o tabla agrupada en cap. 4) */}
          <section className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/30">
              {ch.figure ? (
                <iframe
                  key={ch.figure}
                  src={ch.figure}
                  title={ch.title}
                  className="h-[460px] w-full border-0 md:h-[540px]"
                  loading="lazy"
                />
              ) : (
                <div className="grid h-[460px] place-items-center p-6 md:h-[540px]">
                  <div className="grid w-full max-w-[560px] gap-3">
                    {[
                      { t: "Motorkanal · 210 personas", c: "Empleo estable, baja densidad" },
                      { t: "Suelo · 167.035 m²", c: "Agrosistema stepa → campus" },
                      { t: "Energía · 3.280 GWh/a", c: "≈ 1/3 de Aragón" },
                      { t: "Agua · 210.008 m³/a", c: "doméstica + industrial" },
                    ].map((r) => (
                      <div key={r.t} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3">
                        <span className="text-[13px] font-medium text-slate-100">{r.t}</span>
                        <span className="text-[12px] text-amber-300/90">{r.c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <p className="mt-2 text-[10.5px] leading-snug text-slate-500">{ch.nota}</p>
          </section>

          {/* Texto + datos + impactos */}
          <aside className="order-1 flex flex-col gap-5 lg:order-2">
            <header>
              <h2 className="text-xl font-bold tracking-tight">{ch.title}</h2>
              <p className="mt-0.5 text-[13px] text-amber-300/90">{ch.subtitle}</p>
            </header>
            <p className="text-[13.5px] leading-relaxed text-slate-400">{ch.intro}</p>

            {/* datos */}
            <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dl className="divide-y divide-slate-800/70">
                {ch.data.map((d) => (
                  <div key={d.k} className="flex items-start justify-between gap-3 py-2 first:pt-0 last:pb-0">
                    <dt className="text-[11.5px] text-slate-500">{d.k}</dt>
                    <dd className="flex shrink-0 items-center gap-1.5 text-right">
                      <span className="text-[12.5px] font-semibold tabular-nums text-slate-100">{d.v}</span>
                      {d.src && (
                        <span className={`rounded border px-1 text-[8.5px] uppercase tracking-wide ${SRC_TAG[d.src].cls}`}>
                          {SRC_TAG[d.src].text}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* impactos */}
            <section className="grid gap-5">
              {ch.impacts.neg && <ImpactList items={ch.impacts.neg} kind="neg" />}
              {ch.impacts.pos && <ImpactList items={ch.impacts.pos} kind="pos" />}
            </section>
          </aside>
        </div>
      </div>

      {/* navegación inferior + fuentes */}
      <footer className="mx-auto -mt-2 max-w-[1360px] px-5 pb-8">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setIdx((v) => Math.max(v - 1, 0))}
            disabled={idx === 0}
            className="rounded-lg border border-slate-800 px-4 py-2 text-[12px] text-slate-300 transition hover:bg-slate-800/60 disabled:opacity-30"
          >
            ← Anterior
          </button>
          <div className="flex gap-1.5">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setIdx(i)}
                aria-label={c.tab}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-amber-400" : "w-1.5 bg-slate-700"}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIdx((v) => Math.min(v + 1, CHAPTERS.length - 1))}
            disabled={idx === CHAPTERS.length - 1}
            className="rounded-lg border border-slate-800 px-4 py-2 text-[12px] text-slate-300 transition hover:bg-slate-800/60 disabled:opacity-30"
          >
            Siguiente →
          </button>
        </div>
        <p className="mt-4 text-center text-[10px] text-slate-600">
          Datos de la Resolución del Inaga 10/07/2026 (DIA + AAI del campus CAR). Derivados marcados «est.» con metodología en el repo (datacenter-observatory-aragon).
        </p>
      </footer>
    </main>
  );
}
