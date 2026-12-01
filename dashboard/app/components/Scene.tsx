"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map as MLMap, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import campos from "../data/campos.json";

type Ring = number[][];

const geo = campos as unknown as {
  center: [number, number];
  parcela: number[][];
  ambito: number[][];
  buildings: { nombre: string; polygon: number[][]; altura_m: number; tipo: string }[];
  subestaciones: { nombre: string; polygon: number[][]; altura_m: number }[];
  reservorios: { nombre: string; center: [number, number]; r_m: number }[];
  capas_ambientales: {
    hic_1520: { nombre: string; polygon: number[][]; nota: string };
    lic_rn2000: { nombre: string; center: [number, number]; buffer_m: number; nota: string };
  };
  utm_source: string;
  notas: string;
};

const MAP_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    esri: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution: "Imágenes © Esri, Maxar, Earthstar Geographics",
    },
  },
  layers: [{ id: "esri", type: "raster", source: "esri" }],
};

function ringToGF(ring: number[][], properties: Record<string, unknown>) {
  return {
    type: "Feature" as const,
    geometry: { type: "Polygon" as const, coordinates: [ring] },
    properties,
  };
}

function circleGeom(
  center: [number, number],
  radiusM: number,
  properties: Record<string, unknown>,
  steps = 64
) {
  const [lon, lat] = center;
  const mPerLon = 111320 * Math.cos((lat * Math.PI) / 180);
  const mPerLat = 110574;
  const ring: number[][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * 2 * Math.PI;
    ring.push([lon + Math.cos(a) * radiusM / mPerLon, lat + Math.sin(a) * radiusM / mPerLat]);
  }
  return ringToGF(ring, properties);
}

/** Área aproximada de un anillo en m² (shoelace sobre coords lon/lat locales). */
function areaM2(ring: number[][]): number {
  const lat0 = ring[0][1];
  const mPerLon = 111320 * Math.cos((lat0 * Math.PI) / 180);
  let sum = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [x1, y1] = [ring[i][0] * mPerLon, ring[i][1] * 110574];
    const [x2, y2] = [ring[i + 1][0] * mPerLon, ring[i + 1][1] * 110574];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

/** Alturas esquemáticas con leve variación (la AAI no publica alturas de edificios). */
const ALT_VAR = [15.0, 14.2, 15.6, 14.8, 15.3, 14.5, 15.1];

/** Descripción funcional por tipo de edificio (Datos AAI: pág 41–43, 72–73). */
const DESC: Record<string, string> = {
  data: "Sala de datos · AHUs laterales · grupos de reserva y belly tank 18 m³",
  aux: "Edificio auxiliar (archivo/control) · grupos tipo 3 (880 kWe)",
  subestacion: "Subestación eléctrica · grupos tipo 3 · transformadores",
  reservorio: "Reservorio de agua bruta · soporta planta FV flotante · balsa 190.297 m³ en el entorno",
};

const TOOLTIP_LAYERS = [
  "bld-extrusion",
  "hic-fill",
  "parcela-fill",
  "reserv-fill",
  "pv-fill",
  "lic-fill",
];

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [showAmbiental, setShowAmbiental] = useState(false);
  const [showPv, setShowPv] = useState(true);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: [geo.center[0], geo.center[1]],
      zoom: 15.3,
      pitch: 54,
      bearing: -18,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-right");
    mapRef.current = map;

    map.on("load", () => {
      // — terreno real (AWS Open Data — Terrain Tiles, sin API key)
      try {
        map.addSource("dem", {
          type: "raster-dem",
          tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
          encoding: "terrarium",
          tileSize: 256,
          maxzoom: 15,
          attribution: "Terreno: AWS Open Data (Terrain Tiles)",
        });
        map.setTerrain({ source: "dem", exaggeration: 1.15 });
        map.addLayer({
          id: "hillshade",
          type: "hillshade",
          source: "dem",
          paint: {
            "hillshade-shadow-color": "#1e293b",
            "hillshade-highlight-color": "#ffffff",
            "hillshade-exaggeration": 0.2,
          },
        });
      } catch {
        /* si el DEM falla, el plano funciona igual */
      }

      // — perímetro del ámbito conjunto (velo bajo)
      map.addSource("ambito", {
        type: "geojson",
        data: ringToGF(geo.ambito, { nombre: "Ámbito conjunto", tipo: "1.285.491 m² (AAI pág 41)" }),
      });
      map.addLayer({
        id: "ambito-line",
        type: "line",
        source: "ambito",
        paint: { "line-color": "#ffffff", "line-width": 1.6, "line-opacity": 0.35, "line-dasharray": [3, 2] },
      });

      // — parcela del campus
      map.addSource("parcela", {
        type: "geojson",
        data: ringToGF(geo.parcela, { nombre: "Parcela CAR", tipo: "167.035 m² (AAI pág 41)" }),
      });
      map.addLayer({
        id: "parcela-fill",
        type: "fill",
        source: "parcela",
        paint: { "fill-color": "#e2e8f0", "fill-opacity": 0.05 },
      });
      map.addLayer({
        id: "parcela-line",
        type: "line",
        source: "parcela",
        paint: { "line-color": "#f1f5f9", "line-width": 1.1, "line-opacity": 0.4 },
      });

      // — HIC 1520* (aproximado) y buffer del LIC, con velo natural
      map.addSource("hic", {
        type: "geojson",
        data: ringToGF(geo.capas_ambientales.hic_1520.polygon, {
          nombre: geo.capas_ambientales.hic_1520.nombre,
          tipo: "Hábitat prioritario — reposición 1:1",
          nota: geo.capas_ambientales.hic_1520.nota,
        }),
      });
      map.addLayer({
        id: "hic-fill",
        type: "fill",
        source: "hic",
        paint: { "fill-color": "#84cc16", "fill-opacity": 0.16 },
      });
      map.addLayer({
        id: "hic-line",
        type: "line",
        source: "hic",
        paint: { "line-color": "#bef264", "line-width": 1.4, "line-dasharray": [2, 2], "line-opacity": 0.6 },
      });

      map.addSource("lic", {
        type: "geojson",
        data: circleGeom(geo.capas_ambientales.lic_rn2000.center, geo.capas_ambientales.lic_rn2000.buffer_m, {
          nombre: geo.capas_ambientales.lic_rn2000.nombre,
          nota: geo.capas_ambientales.lic_rn2000.nota,
        }),
      });
      map.addLayer({
        id: "lic-fill",
        type: "fill",
        source: "lic",
        paint: { "fill-color": "#d946ef", "fill-opacity": 0.05 },
      });
      map.addLayer({
        id: "lic-line",
        type: "line",
        source: "lic",
        paint: { "line-color": "#f0abfc", "line-width": 1.2, "line-opacity": 0.45 },
      });

      // — reservorios de agua (agua real) + FV flotante como面板 azul fotovoltaico
      map.addSource("reserv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m, {
              nombre: r.nombre,
              tipo: "Reservorio de agua bruta",
              nota: DESC.reservorio,
            })
          ),
        },
      });
      map.addLayer({
        id: "reserv-fill",
        type: "fill",
        source: "reserv",
        paint: { "fill-color": "#1d4ed8", "fill-opacity": 0.5 },
      });
      map.addLayer({
        id: "reserv-line",
        type: "line",
        source: "reserv",
        paint: { "line-color": "#93c5fd", "line-width": 1.2, "line-opacity": 0.7 },
      });

      map.addSource("pv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m * 0.8, {
              nombre: "Planta FV flotante",
              tipo: "5.750 kWp · 11.656 módulos × 590 Wp (AAI pág 41)",
              nota: "Paneles monocristalinos sobre bateas — autoconsumo (~0,25% del consumo del campus)",
            })
          ),
        },
      });
      map.addLayer({
        id: "pv-fill",
        type: "fill",
        source: "pv",
        paint: { "fill-color": "#0b1e6b", "fill-opacity": 0.75 },
      });

      // — edificios con materiales realistas (hormigón/metal industrial)
      let altIdx = 0;
      map.addSource("buildings", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            ...geo.buildings.map((b) => {
              const esData = b.tipo === "data";
              const altura = esData ? ALT_VAR[altIdx++ % ALT_VAR.length] : b.altura_m;
              const area = Math.round(areaM2(b.polygon));
              return ringToGF(b.polygon, {
                nombre: b.nombre,
                tipo: esData ? "Edificio de datos" : "Auxiliar (archivo/control)",
                altura,
                area,
                desc: DESC[esData ? "data" : "aux"],
                nota:
                  "Superficie y volumetría ESQUEMÁTICAS (inferidas; la AAI no publica planos). Altura de referencia.",
              });
            }),
            ...geo.subestaciones.map((s) =>
              ringToGF(s.polygon, {
                nombre: s.nombre,
                tipo: "Subestación eléctrica",
                altura: s.altura_m,
                area: Math.round(areaM2(s.polygon)),
                desc: DESC.subestacion,
                nota: "Ubicación esquemática dentro de la parcela.",
              })
            ),
          ],
        },
      });
      map.addLayer({
        id: "bld-extrusion",
        type: "fill-extrusion",
        source: "buildings",
        paint: {
          "fill-extrusion-color": [
            "interpolate",
            ["linear"],
            ["get", "altura"],
            8,
            "#b9c2cb",
            15,
            "#98a2ac",
          ],
          "fill-extrusion-height": ["get", "altura"],
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.96,
          "fill-extrusion-vertical-gradient": true,
        },
      });

      // — tooltip por elemento
      const tip = tipRef.current;
      const onMove = (e: maplibregl.MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }) => {
        if (!tip) return;
        const f = e.features && e.features[0];
        const p = f?.properties as
          | { nombre?: string; tipo?: string; nota?: string; desc?: string; area?: string }
          | undefined;
        if (!p?.nombre) {
          tip.style.display = "none";
          return;
        }
        const bits = [p.nombre, p.tipo, p.area ? `≈${p.area} m²` : null, p.desc, p.nota].filter(
          Boolean
        ) as string[];
        tip.innerHTML = bits.map((t) => `<div>${t}</div>`).join("");
        tip.style.display = "block";
        tip.style.left = `${e.point.x + 12}px`;
        tip.style.top = `${e.point.y + 12}px`;
      };
      const onLeave = () => {
        if (tip) tip.style.display = "none";
      };
      for (const id of TOOLTIP_LAYERS) map.on("mousemove", id, onMove);
      map.on("mouseout", onLeave);

      setReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const setVis = (id: string, vis: boolean) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", vis ? "visible" : "none");
    };
    setVis("hic-fill", showAmbiental);
    setVis("hic-line", showAmbiental);
    setVis("lic-fill", showAmbiental);
    setVis("lic-line", showAmbiental);
    setVis("pv-fill", showPv);
  }, [ready, showAmbiental, showPv]);

  const LEGEND = [
    { c: "#98a2ac", t: "Edificio de datos (7)" },
    { c: "#b9c2cb", t: "Auxiliares · archivos y control" },
    { c: "#7c8794", t: "Subestaciones (2)" },
    { c: "#0b1e6b", t: "FV flotante sobre reservorios" },
    { c: "#84cc16", t: "HIC 1520* estepas yesosas (aprox.)" },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <div ref={containerRef} style={{ position: "absolute", inset: 0 }} />
      <div
        ref={tipRef}
        className="pointer-events-none absolute z-30 hidden max-w-[260px] rounded-md border border-slate-600 bg-slate-900/95 px-2 py-1.5 text-[11px] leading-snug text-slate-100 shadow-xl"
      />

      <div className="absolute left-3 top-3 z-20 w-[178px] rounded-lg border border-slate-700/70 bg-slate-900/80 p-2.5 shadow-lg backdrop-blur">
        <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-widest text-slate-400">
          Leyenda
        </p>
        <ul className="space-y-1">
          {LEGEND.map((l) => (
            <li key={l.t} className="flex items-center gap-2 text-[10px] text-slate-300">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: l.c }} />
              {l.t}
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute bottom-3 left-3 z-20 flex max-w-[280px] flex-col gap-2 rounded-lg border border-slate-700/70 bg-slate-900/80 p-3 text-xs text-slate-200 shadow-lg backdrop-blur">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={showAmbiental}
            onChange={(e) => setShowAmbiental(e.target.checked)}
            className="accent-lime-400"
          />
          Capas ambientales (HIC 1520* · LIC)
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={showPv}
            onChange={(e) => setShowPv(e.target.checked)}
            className="accent-blue-500"
          />
          FV flotante (11.656 módulos)
        </label>
        <p className="text-[10px] leading-snug text-slate-400">{geo.notas}</p>
      </div>
    </div>
  );
}
