"use client";

import React, { useMemo, useState } from "react";
import DeckGL from "@deck.gl/react";
import type { PickingInfo } from "@deck.gl/core";
import { PolygonLayer, ScatterplotLayer, PathLayer } from "@deck.gl/layers";
import type { Feature, Geometry } from "geojson";
import campos from "../data/campos.json";

type Ring = number[][];
type Poly3 = number[][][];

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

const INITIAL_VIEW = {
  longitude: geo.center[0],
  latitude: geo.center[1],
  zoom: 14.4,
  pitch: 46,
  bearing: -18,
};

const MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json";

function ringToFeature(r: Ring, properties: Record<string, unknown>): Feature<Geometry> {
  const coords: Poly3 = [r as unknown as number[][]];
  return { type: "Feature", geometry: { type: "Polygon", coordinates: coords }, properties };
}

export default function Scene() {
  const [showAmbiental, setShowAmbiental] = useState(true);
  const [showPv, setShowPv] = useState(true);

  const layers = useMemo(() => {
    const features: Feature<Geometry>[] = [];

    for (const b of geo.buildings) {
      features.push(
        ringToFeature(b.polygon, {
          nombre: b.nombre,
          tipo: b.tipo === "data" ? "Edificio de datos" : "Auxiliar",
          altura: b.altura_m,
        })
      );
    }
    for (const s of geo.subestaciones) {
      features.push(ringToFeature(s.polygon, { nombre: s.nombre, tipo: "Subestación", altura: s.altura_m }));
    }

    const buildingLayer = new PolygonLayer({
      id: "buildings",
      data: features,
      extruded: true,
      wireframe: true,
      getPolygon: (f: any) => f.geometry.coordinates,
      getElevation: (f: any) => f.properties.altura,
      getFillColor: (f: any) =>
        f.properties.tipo === "Edificio de datos" ? [13, 148, 136, 230] : [100, 116, 139, 210],
      getLineColor: [226, 232, 240, 255],
      lineWidthMinPixels: 1,
      pickable: true,
    });

    const parcelaLayer = new PolygonLayer({
      id: "parcela",
      data: [ringToFeature(geo.parcela[0], { nombre: "Parcela CAR", tipo: "167.035 m² (AAI pág 41)" })],
      extruded: false,
      filled: true,
      getFillColor: [148, 163, 184, 26],
      getLineColor: [226, 232, 240, 110],
      lineWidthMinPixels: 1.5,
      pickable: true,
    });

    const ambitoLayer = new PathLayer({
      id: "ambito",
      data: [{ path: [...(geo.ambito[0] as number[][]), geo.ambito[0][0]], nombre: "Ámbito conjunto", tipo: "1.285.491 m² (AAI pág 41)" }],
      getPath: (d: any) => d.path,
      getColor: [250, 204, 21, 200],
      getWidth: 2.2,
      widthMinPixels: 2,
      pickable: true,
    });

    const layersOut = [ambitoLayer, parcelaLayer];

    if (showAmbiental) {
      layersOut.push(
        new PolygonLayer({
          id: "hic1520",
          data: [
            ringToFeature(geo.capas_ambientales.hic_1520.polygon, {
              nombre: geo.capas_ambientales.hic_1520.nombre,
              tipo: "Hábitat prioritario compensación 1:1",
              nota: geo.capas_ambientales.hic_1520.nota,
            }),
          ],
          extruded: false,
          getFillColor: [132, 204, 22, 80],
          getLineColor: [163, 230, 53, 220],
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
          getLineColor: [217, 70, 239, 220],
          lineWidthMinPixels: 2,
          pickable: true,
        })
      );
    }

    layersOut.push(buildingLayer);

    layersOut.push(
      new ScatterplotLayer({
        id: "reservorios",
        data: geo.reservorios,
        getPosition: (d: any) => d.center,
        radiusUnits: "meters",
        getRadius: (d: any) => d.r_m,
        stroked: true,
        filled: true,
        getFillColor: [56, 130, 246, 70],
        getLineColor: [125, 211, 252, 255],
        lineWidthMinPixels: 2,
        pickable: true,
      })
    );

    if (showPv) {
      layersOut.push(
        new ScatterplotLayer({
          id: "pv",
          data: geo.reservorios,
          getPosition: (d: any) => d.center,
          radiusUnits: "meters",
          getRadius: (d: any) => d.r_m * 0.82,
          stroked: false,
          filled: true,
          getFillColor: [250, 204, 21, 190],
          pickable: true,
        })
      );
    }

    return layersOut;
  }, [showAmbiental, showPv]);

  const getTooltip = (info: PickingInfo) => {
    const obj = (info.object as any)?.properties ?? (info.object as any);
    if (!obj?.nombre) return null;
    const bits = [obj.nombre, obj.tipo, obj.nota].filter(Boolean) as string[];
    return {
      html: `<div style="font:11px ui-sans-serif,system-ui;color:#e2e8f0">${bits
        .map((t) => `<div>${t}</div>`)
        .join("")}</div>`,
      style: { backgroundColor: "#0f172a", border: "1px solid #334155" },
    };
  };

  return (
    <div className="relative h-full w-full">
      <DeckGL
        initialViewState={INITIAL_VIEW}
        controller={true}
        layers={layers}
        mapStyle={MAP_STYLE}
        getTooltip={getTooltip}
      />
      <div className="absolute bottom-3 left-3 z-10 flex max-w-[280px] flex-col gap-2 rounded-lg border border-slate-700 bg-slate-900/85 p-3 text-xs text-slate-200 backdrop-blur">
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
