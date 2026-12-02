"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map as MLMap, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import campos from "../data/campos.json";

type Ring = number[][];

export type ChapterCfg = {
  id: number;
  title: string;
  view: { center: [number, number]; zoom: number; pitch: number; bearing: number };
  mapState: { ambient: boolean; buildings: boolean; labels: boolean; pv: boolean };
};

const geo = campos as unknown as {
  center: [number, number];
  parcela: number[][];
  ambito: number[][];
  buildings: { nombre: string; polygon: number[][]; altura_m: number; area_m2: number; tipo: string }[];
  subestaciones: { nombre: string; polygon: number[][]; altura_m: number; area_m2: number }[];
  reservorios: { nombre: string; center: [number, number]; r_m: number }[];
  capas_ambientales: {
    hic_1520: { nombre: string; polygon: number[][]; nota: string };
    lic_rn2000: { nombre: string; center: [number, number]; buffer_m: number; nota: string };
  };
  utm_source: string;
  notas: string;
};

/** Calcula área m² de un anillo lon/lat. */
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

const DESC: Record<string, string> = {
  data: "Sala de datos · AHUs laterales · grupos de reserva · belly tank 18 m³",
  aux: "Archivo de datos / control · grupos tipo 3 (880 kWe)",
  subestacion: "Subestación eléctrica · transformadores · grupos tipo 3",
  reservorio: "Reservorio de agua bruta · soporte de la FV flotante",
};

/** Etiquetas geográficas reales del entorno (OSM/AAI). Distancias referenciales. */
const LABELS: { name: string; sub: string; lon: number; lat: number }[] = [
  { name: "La Cartuja Baja", sub: "núcleo más próximo · ~1,5 km al NE", lon: -0.7875, lat: 41.5827 },
  { name: "Polígono Empresarium", sub: "colindante al O de la parcela", lon: -0.8189, lat: 41.5718 },
  { name: "Zaragoza (casco histórico)", sub: "5,9 km al NO (AAI pág 41)", lon: -0.8891, lat: 41.6523 },
  { name: "Canal Imperial de Aragón", sub: "toma de agua industrial · al N del ámbito", lon: -0.8209, lat: 41.5861 },
  { name: "LIC ES2430091-1", sub: "Red Natura 2000 · a 3.439 m (AAI pág 20)", lon: -0.7629, lat: 41.5759 },
];

const MAP_STYLE: StyleSpecification = {
  version: 8,
  glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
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

const ALT_VAR = [15.0, 14.2, 15.6, 14.8, 15.3, 14.5, 15.1];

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
  const ring: number[][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * 2 * Math.PI;
    ring.push([lon + Math.cos(a) * radiusM / mPerLon, lat + Math.sin(a) * radiusM / 110574]);
  }
  return ringToGF(ring, properties);
}

export default function Scene({ chapter }: { chapter: ChapterCfg }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const firstFly = useRef(true);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: chapter.view.center,
      zoom: chapter.view.zoom - 1,
      pitch: chapter.view.pitch,
      bearing: chapter.view.bearing,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-right");
    mapRef.current = map;

    map.on("load", () => {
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
      } catch {
        /* DEM opcional */
      }

      // — etiquetas de lugares con distancia
      map.addSource("labels", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: LABELS.map((l) => ({
            type: "Feature" as const,
            geometry: { type: "Point" as const, coordinates: [l.lon, l.lat] },
            properties: { name: l.name, sub: l.sub },
          })),
        },
      });
      map.addLayer({
        id: "lbl-main",
        type: "symbol",
        source: "labels",
        layout: {
          "text-field": ["get", "name"],
          "text-font": ["Noto Sans Regular"],
          "text-size": 12.5,
          "text-offset": [0, -1.1],
          "text-anchor": "bottom",
        },
        paint: {
          "text-color": "#f8fafc",
          "text-halo-color": "#0f172a",
          "text-halo-width": 1.9,
        },
      });
      map.addLayer({
        id: "lbl-sub",
        type: "symbol",
        source: "labels",
        layout: {
          "text-field": ["get", "sub"],
          "text-font": ["Noto Sans Regular"],
          "text-size": 10,
          "text-offset": [0, 0.1],
          "text-anchor": "top",
        },
        paint: {
          "text-color": "#e2e8f0",
          "text-halo-color": "#0f172a",
          "text-halo-width": 1.6,
        },
      });
      map.addLayer({
        id: "lbl-dot",
        type: "circle",
        source: "labels",
        paint: {
          "circle-radius": 4.5,
          "circle-color": "#f8fafc",
          "circle-stroke-color": "#0f172a",
          "circle-stroke-width": 1.4,
        },
      });

      // — perímetro + parcela
      map.addSource("ambito", {
        type: "geojson",
        data: ringToGF(geo.ambito, {}),
      });
      map.addLayer({
        id: "ambito-line",
        type: "line",
        source: "ambito",
        paint: { "line-color": "#fff7ed", "line-width": 1.7, "line-opacity": 0.4, "line-dasharray": [4, 2.5] },
      });
      map.addSource("parcela", { type: "geojson", data: ringToGF(geo.parcela, {}) });
      map.addLayer({
        id: "parcela-fill",
        type: "fill",
        source: "parcela",
        paint: { "fill-color": "#e2e8f0", "fill-opacity": 0.04 },
      });

      // — capas ambientales (debajo de edificios)
      map.addSource("hic", {
        type: "geojson",
        data: ringToGF(geo.capas_ambientales.hic_1520.polygon, {
          nombre: geo.capas_ambientales.hic_1520.nombre,
          tipo: "Hábitat prioritario — reposición 1:1 (HIC 1520* y 6220*)",
          nota: geo.capas_ambientales.hic_1520.nota,
        }),
      });
      map.addLayer({
        id: "hic-fill",
        type: "fill",
        source: "hic",
        paint: { "fill-color": "#65a30d", "fill-opacity": 0.22 },
      });
      map.addLayer({
        id: "hic-line",
        type: "line",
        source: "hic",
        paint: { "line-color": "#a3e635", "line-width": 1.6, "line-dasharray": [2, 2] },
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
        paint: { "fill-color": "#c026d3", "fill-opacity": 0.06 },
      });
      map.addLayer({
        id: "lic-line",
        type: "line",
        source: "lic",
        paint: { "line-color": "#e879f9", "line-width": 1.3, "line-opacity": 0.7 },
      });

      // — reservorios + FV
      map.addSource("reserv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m, { nombre: r.nombre, tipo: "Reservorio de agua bruta", desc: DESC.reservorio })
          ),
        },
      });
      map.addLayer({
        id: "reserv-fill",
        type: "fill",
        source: "reserv",
        paint: { "fill-color": "#1d4ed8", "fill-opacity": 0.55 },
      });
      map.addLayer({
        id: "reserv-line",
        type: "line",
        source: "reserv",
        paint: { "line-color": "#93c5fd", "line-width": 1.2 },
      });
      map.addSource("pv", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: geo.reservorios.map((r) =>
            circleGeom(r.center, r.r_m * 0.8, {
              nombre: "Planta FV flotante",
              tipo: "5.750 kWp · 11.656 módulos × 590 Wp",
              nota: "Autoconsumo — ~0,25% del consumo del campus (modelado PVGIS)",
            })
          ),
        },
      });
      map.addLayer({
        id: "pv-fill",
        type: "fill",
        source: "pv",
        paint: { "fill-color": "#1e3a8a", "fill-opacity": 0.8 },
      });

      // — edificios (encima de todo lo anterior)
      let altIdx = 0;
      map.addSource("buildings", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            ...geo.buildings.map((b) => {
              const esData = b.tipo === "data";
              const altura = esData ? ALT_VAR[altIdx++ % ALT_VAR.length] : b.altura_m;
              return ringToGF(b.polygon, {
                nombre: b.nombre,
                kind: esData ? "data" : "aux",
                tipo: esData ? "Edificio de datos" : "Auxiliar (archivo/control)",
                altura,
                area: b.area_m2,
                desc: DESC[esData ? "data" : "aux"],
                nota: "Volumen esquemático — la AAI no publica planos de planta",
              });
            }),
            ...geo.subestaciones.map((s) =>
              ringToGF(s.polygon, {
                nombre: s.nombre,
                kind: "sub",
                tipo: "Subestación eléctrica",
                altura: s.altura_m,
                area: s.area_m2,
                desc: DESC.subestacion,
                nota: "Ubicación esquemática",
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
            "match",
            ["get", "kind"],
            "data",
            "#8f9aa6",
            "aux",
            "#c2cad2",
            "#6f7a86",
          ],
          "fill-extrusion-height": ["get", "altura"],
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.95,
          "fill-extrusion-vertical-gradient": true,
        },
      });
      // contorno destacado para el edificio hovered/clicado
      map.addLayer({
        id: "bld-outline",
        type: "line",
        source: "buildings",
        paint: { "line-color": "#fbbf24", "line-width": 2.6 },
        filter: ["==", ["get", "nombre"], "__none__"],
      });

      // — tooltips
      const tip = tipRef.current;
      const TOOLTIP_LAYERS = ["bld-extrusion", "reserv-fill", "pv-fill", "hic-fill", "lic-fill"];
      const onMove = (e: maplibregl.MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }) => {
        if (!tip) return;
        const p = e.features?.[0]?.properties as
          | { nombre?: string; tipo?: string; nota?: string; desc?: string; area?: number }
          | undefined;
        if (!p?.nombre) {
          tip.style.display = "none";
          return;
        }
        const bits = [
          p.nombre,
          p.tipo,
          p.area ? `≈ ${p.area.toLocaleString("es-ES")} m² en planta` : null,
          p.desc,
          p.nota,
        ].filter(Boolean) as string[];
        tip.innerHTML = bits.map((t) => `<div>${t}</div>`).join("");
        tip.style.display = "block";
        tip.style.left = `${e.point.x + 14}px`;
        tip.style.top = `${e.point.y + 14}px`;
      };
      const onLeave = () => {
        if (tip) tip.style.display = "none";
      };
      for (const id of TOOLTIP_LAYERS) map.on("mousemove", id, onMove);
      map.on("mouseout", onLeave);

      // — clic en edificio: contorno fijo + callback
      map.on("click", "bld-extrusion", (e) => {
        const nombre = e.features?.[0]?.properties?.nombre;
        if (nombre) {
          map.setFilter("bld-outline", ["==", ["get", "nombre"], nombre]);
        }
      });

      setReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // — reacción al capítulo: vuelo + visibilidad
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;

    const vis = (id: string, on: boolean) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
    };
    vis("hic-fill", chapter.mapState.ambient);
    vis("hic-line", chapter.mapState.ambient);
    vis("lic-fill", chapter.mapState.ambient);
    vis("lic-line", chapter.mapState.ambient);
    vis("pv-fill", chapter.mapState.pv);
    vis("lbl-main", chapter.mapState.labels);
    vis("lbl-sub", chapter.mapState.labels);
    vis("lbl-dot", chapter.mapState.labels);
    vis("ambito-line", chapter.mapState.labels);
    if (map.getLayer("bld-extrusion")) {
      vis("bld-extrusion", chapter.mapState.buildings);
      vis("bld-outline", false);
    }

    // solo en el primer capítulo evitamos el vuelo (ya está centrado)
    const opts = {
      center: chapter.view.center,
      zoom: chapter.view.zoom,
      pitch: chapter.view.pitch,
      bearing: chapter.view.bearing,
      duration: 1600,
      essential: true,
    };
    if (firstFly.current) {
      firstFly.current = false;
      map.jumpTo(opts);
    } else {
      map.flyTo(opts);
    }
  }, [chapter, ready]);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div ref={containerRef} style={{ position: "absolute", inset: 0 }} />
      <div
        ref={tipRef}
        className="pointer-events-none absolute z-30 hidden max-w-[270px] rounded-md border border-slate-600 bg-slate-900/95 px-2.5 py-2 text-[11px] leading-snug text-slate-100 shadow-xl"
      />
    </div>
  );
}

export { DESC, LABELS, areaM2 };
