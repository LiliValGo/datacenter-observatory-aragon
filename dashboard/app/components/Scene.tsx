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
    carto: {
      type: "raster",
      tiles: [
        "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors © CARTO",
    },
  },
  layers: [
    { id: "carto", type: "raster", source: "carto" },
  ],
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
  const [showAmbiental, setShowAmbiental] = useState(true);
  const [showPv, setShowPv] = useState(true);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: [geo.center[0], geo.center[1]],
      zoom: 15.1,
      pitch: 55,
      bearing: -18,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    mapRef.current = map;

    map.on("load", () => {
      // — perímetro del ámbito conjunto
      map.addSource("ambito", {
        type: "geojson",
        data: ringToGF(geo.ambito, { nombre: "Ámbito conjunto", tipo: "1.285.491 m² (AAI pág 41)" }),
      });
      map.addLayer({
        id: "ambito-line",
        type: "line",
        source: "ambito",
        paint: { "line-color": "#facc15", "line-width": 2.2 },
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
        paint: { "fill-color": "#94a3b8", "fill-opacity": 0.1 },
      });
      map.addLayer({
        id: "parcela-line",
        type: "line",
        source: "parcela",
        paint: { "line-color": "#e2e8f0", "line-width": 1.4, "line-opacity": 0.6 },
      });

      // — HIC 1520* (aproximado) y buffer del LIC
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
        paint: { "fill-color": "#84cc16", "fill-opacity": 0.3 },
      });
      map.addLayer({
        id: "hic-line",
        type: "line",
        source: "hic",
        paint: { "line-color": "#a3e635", "line-width": 1.8, "line-dasharray": [2, 1.5] },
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
        paint: { "fill-color": "#d946ef", "fill-opacity": 0.08 },
      });
      map.addLayer({
        id: "lic-line",
        type: "line",
        source: "lic",
        paint: { "line-color": "#e879f9", "line-width": 1.6, "line-opacity": 0.8 },
      });

      // — reservorios de agua + PV flotante encima
      map.addSource("reserv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m, { nombre: r.nombre, tipo: "Reservorio de agua bruta" })
          ),
        },
      });
      map.addLayer({
        id: "reserv-fill",
        type: "fill",
        source: "reserv",
        paint: { "fill-color": "#3b82f6", "fill-opacity": 0.35 },
      });
      map.addLayer({
        id: "reserv-line",
        type: "line",
        source: "reserv",
        paint: { "line-color": "#7dd3fc", "line-width": 1.8 },
      });

      map.addSource("pv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m * 0.8, {
              nombre: "Planta FV flotante",
              tipo: "5.750 kWp · 11.656 módulos × 590 Wp (AAI pág 41)",
            })
          ),
        },
      });
      map.addLayer({
        id: "pv-fill",
        type: "fill",
        source: "pv",
        paint: { "fill-color": "#facc15", "fill-opacity": 0.7 },
      });

      // — edificios extruidos (3D nativo de MapLibre)
      map.addSource("buildings", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            ...geo.buildings.map((b) =>
              ringToGF(b.polygon, {
                nombre: b.nombre,
                tipo: b.tipo === "data" ? "Edificio de datos" : "Auxiliar",
                altura: b.altura_m,
              })
            ),
            ...geo.subestaciones.map((s) =>
              ringToGF(s.polygon, { nombre: s.nombre, tipo: "Subestación", altura: s.altura_m })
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
            "match",
            ["get", "tipo"],
            "Edificio de datos",
            "#14b8a6",
            "#64748b",
          ],
          "fill-extrusion-height": ["get", "altura"],
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.93,
        },
      });

      // — tooltip compartido
      const tip = tipRef.current;
      const onMove = (e: maplibregl.MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }) => {
        if (!tip) return;
        const f = e.features && e.features[0];
        const p = f?.properties as { nombre?: string; tipo?: string; nota?: string } | undefined;
        if (!p?.nombre) {
          tip.style.display = "none";
          return;
        }
        const bits = [p.nombre, p.tipo, p.nota].filter(Boolean);
        tip.innerHTML = bits.map((t) => `<div>${t}</div>`).join("");
        tip.style.display = "block";
        const rect = map.getContainer().getBoundingClientRect();
        tip.style.left = `${e.point.x + (rect.left < 0 ? 0 : 0) + 12}px`;
        tip.style.top = `${e.point.y + 12}px`;
      };
      const onLeave = () => {
        if (tip) tip.style.display = "none";
      };
      for (const id of TOOLTIP_LAYERS) {
        map.on("mousemove", id, onMove);
      }
      map.on("mouseout", onLeave);

      setReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // — toggles de visibilidad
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

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />
      <div
        ref={tipRef}
        className="pointer-events-none absolute z-30 hidden max-w-[260px] rounded-md border border-slate-600 bg-slate-900/95 px-2 py-1.5 text-[11px] leading-snug text-slate-100 shadow-xl"
      />
      <div className="absolute bottom-3 left-3 z-20 flex max-w-[280px] flex-col gap-2 rounded-lg border border-slate-700 bg-slate-900/85 p-3 text-xs text-slate-200 shadow-lg">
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
            className="accent-yellow-400"
          />
          Solar flotante (11.656 módulos)
        </label>
        <p className="text-[10px] leading-snug text-slate-400">{geo.notas}</p>
      </div>
    </div>
  );
}
