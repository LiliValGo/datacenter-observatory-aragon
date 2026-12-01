"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map as MLMap, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapLibreOverlay } from "@deck.gl/maplibre";
import { PolygonLayer, ScatterplotLayer, PathLayer } from "@deck.gl/layers";
import type { Layer, PickingInfo } from "@deck.gl/core";
import type { Feature, Geometry } from "geojson";
import campos from "../data/campos.json";

type Ring = number[][];

const geo = campos as unknown as {
  center: [number, number];
  parcela: Ring[];
  ambito: Ring[];
  buildings: { nombre: string; polygon: Ring; altura_m: number; tipo: string }[];
  subestaciones: { nombre: string; polygon: Ring; altura_m: number }[];
  reservorios: { nombre: string; center: [number, number]; r_m: number }[];
  capas_ambientales: {
    hic_1520: { nombre: string; polygon: Ring; nota: string };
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
  layers: [{ id: "carto", type: "raster", source: "carto" }],
};

function ringToFeature(r: Ring, properties: Record<string, unknown>): Feature<Geometry> {
  const coords: number[][][] = [r.map(([lon, lat]) => [lon, lat, 0])];
  return { type: "Feature", geometry: { type: "Polygon", coordinates: coords }, properties };
}

const polygonToFeature = (
  ring: number[][],
  properties: Record<string, unknown>
): Feature<Geometry> => ringToFeature(ring, properties);

const INITIAL_VIEW = {
  longitude: geo.center[0],
  latitude: geo.center[1],
  zoom: 14.2,
  pitch: 52,
  bearing: -18,
};

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const overlayRef = useRef<MapLibreOverlay | null>(null);
  const [ready, setReady] = useState(false);
  const [showAmbiental, setShowAmbiental] = useState(true);
  const [showPv, setShowPv] = useState(true);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: [INITIAL_VIEW.longitude, INITIAL_VIEW.latitude],
      zoom: INITIAL_VIEW.zoom,
      pitch: INITIAL_VIEW.pitch,
      bearing: INITIAL_VIEW.bearing,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    mapRef.current = map;
    map.on("load", () => setReady(true));
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const layers = useMemo(() => {
    const out: Layer[] = [];

    out.push(
      new PathLayer({
        id: "ambito",
        data: [
          {
            path: [...(geo.ambito as unknown as number[][]), geo.ambito[0].slice(0, 2) as unknown as number[]],
            nombre: "Ámbito conjunto",
            tipo: "1.285.491 m² (AAI pág 41)",
          },
        ],
        getPath: (d: any) => d.path,
        getColor: [250, 204, 21, 210],
        getWidth: 2.4,
        widthMinPixels: 2,
        pickable: true,
      }),
      new PolygonLayer({
        id: "parcela",
        data: [ringToFeature(geo.parcela as unknown as number[][], { nombre: "Parcela CAR", tipo: "167.035 m² (AAI pág 41)" })],
        extruded: false,
        filled: true,
        getFillColor: [148, 163, 184, 30],
        getLineColor: [226, 232, 240, 130],
        lineWidthMinPixels: 1.5,
        pickable: true,
      })
    );

    if (showAmbiental) {
      out.push(
        new PolygonLayer({
          id: "hic1520",
          data: [
            ringToFeature(geo.capas_ambientales.hic_1520.polygon as unknown as number[][], {
              nombre: geo.capas_ambientales.hic_1520.nombre,
              tipo: "Hábitat prioritario — reposición 1:1",
              nota: geo.capas_ambientales.hic_1520.nota,
            }),
          ],
          extruded: false,
          getFillColor: [132, 204, 22, 80],
          getLineColor: [163, 230, 53, 230],
          lineWidthMinPixels: 2,
          pickable: true,
        }),
        new ScatterplotLayer({
          id: "licBuffer",
          data: [geo.capas_ambientales.lic_rn2000],
          getPosition: (d: any) => d.center,
          radiusUnits: "meters",
          getRadius: (d: any) => d.buffer_m,
          stroked: true,
          filled: false,
          getLineColor: [217, 70, 239, 230],
          lineWidthMinPixels: 2,
          pickable: true,
        })
      );
    }

    const features: Feature<Geometry>[] = [];
    for (const b of geo.buildings) {
      features.push(
        ringToFeature(b.polygon as unknown as number[][], {
          nombre: b.nombre,
          tipo: b.tipo === "data" ? "Edificio de datos" : "Auxiliar",
          altura: b.altura_m,
        })
      );
    }
    for (const s of geo.subestaciones) {
      features.push(ringToFeature(s.polygon as unknown as number[][], { nombre: s.nombre, tipo: "Subestación", altura: s.altura_m }));
    }

    out.push(
      new PolygonLayer({
        id: "buildings",
        data: features,
        extruded: true,
        wireframe: true,
        getPolygon: (f: any) => f.geometry.coordinates,
        getElevation: (f: any) => f.properties.altura,
        getFillColor: (f: any) =>
          f.properties.tipo === "Edificio de datos" ? [13, 148, 136, 235] : [100, 116, 139, 215],
        getLineColor: [226, 232, 240, 255],
        lineWidthMinPixels: 1,
        pickable: true,
      }),
      new ScatterplotLayer({
        id: "reservorios",
        data: geo.reservorios,
        getPosition: (d: any) => d.center,
        radiusUnits: "meters",
        getRadius: (d: any) => d.r_m,
        stroked: true,
        filled: true,
        getFillColor: [56, 130, 246, 80],
        getLineColor: [125, 211, 252, 255],
        lineWidthMinPixels: 2,
        pickable: true,
      })
    );

    if (showPv) {
      out.push(
        new ScatterplotLayer({
          id: "pv",
          data: geo.reservorios,
          getPosition: (d: any) => d.center,
          radiusUnits: "meters",
          getRadius: (d: any) => d.r_m * 0.8,
          stroked: false,
          filled: true,
          getFillColor: [250, 204, 21, 200],
          pickable: true,
        })
      );
    }

    return out;
  }, [showAmbiental, showPv]);

  const getTooltip: any = (info: PickingInfo) => {
    const obj = (info.object as any)?.properties ?? (info.object as any);
    if (!obj?.nombre) return null;
    const bits = [obj.nombre, obj.tipo, obj.nota].filter(Boolean) as string[];
    return {
      html: `<div style="font:11px ui-sans-serif,system-ui;color:#e2e8f0">${bits
        .map((t) => `<div>${t}</div>`)
        .join("")}</div>`,
      style: { backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: 6 },
    };
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    if (!overlayRef.current) {
      overlayRef.current = new MapLibreOverlay({ layers, getTooltip });
      map.addControl(overlayRef.current as unknown as maplibregl.IControl);
    } else {
      overlayRef.current.setProps({ layers, getTooltip });
    }
  }, [ready, layers, getTooltip]);

  useEffect(() => {
    return () => {
      if (overlayRef.current && mapRef.current) {
        mapRef.current.removeControl(overlayRef.current as unknown as maplibregl.IControl);
        overlayRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="absolute inset-0" />
      <div className="absolute bottom-3 left-3 z-20 flex max-w-[280px] flex-col gap-2 rounded-lg border border-slate-700 bg-slate-900/85 p-3 text-xs text-slate-200 backdrop-blur">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={showAmbiental} onChange={(e) => setShowAmbiental(e.target.checked)} />
          Capas ambientales
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={showPv} onChange={(e) => setShowPv(e.target.checked)} />
          Solar flotante (11.656 módulos)
        </label>
        <span className="text-[10px] leading-snug text-slate-400">{geo.notas}</span>
      </div>
    </div>
  );
}
