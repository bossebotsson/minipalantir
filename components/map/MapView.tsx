'use client';
import { useEffect, useRef, useState } from 'react';
import Map from 'react-map-gl';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, PathLayer } from '@deck.gl/layers';
import { TrackEntity, TrailPoint } from '@/lib/types/track';

export default function MapView({ layers, onDataUpdate }: {
  layers: { air: boolean; sea: boolean; space: boolean };
  onDataUpdate: (data: TrackEntity[], timestamp: string) => void;
}) {
  const [data, setData] = useState<TrackEntity[]>([]);
  const history = useRef<Map<string, TrailPoint[]>>(new Map());
  const MAX_TRAIL = 20;

  useEffect(() => {
    async function load() {
      const url = new URL('/api/tracks', window.location.href);
      url.searchParams.set('air', String(layers.air));
      url.searchParams.set('sea', String(layers.sea));
      url.searchParams.set('space', String(layers.space));
      const resp = await fetch(url.toString());
      const arr: TrackEntity[] = await resp.json();
      const now = new Date().toISOString();
      arr.forEach(e => {
        const trail = history.current.get(e.id) || [];
        const point = { lat: e.lat, lon: e.lon, timestamp: e.timestamp };
        trail.push(point);
        if (trail.length > MAX_TRAIL) trail.shift();
        history.current.set(e.id, trail);
        e.trail = trail;
      });
      setData(arr);
      onDataUpdate(arr, now);
    }
    load();
    const iv = setInterval(load, 10000);
    return () => clearInterval(iv);
  }, [layers]);

  const layersGL = [];
  layersGL.push(new ScatterplotLayer({
    id: 'points', data, pickable: true,
    getPosition: d => [d.lon, d.lat], getFillColor: d => d.domain === 'air'? [0,200,255]: d.domain==='sea'? [0,128,200]: [200,200,0],
    getRadius: 5000,
    onClick: info => onDataUpdate(data, new Date().toISOString())
  }));
  layersGL.push(new PathLayer({
    id: 'trails', data: Array.from(history.current.values()).map(tr=>({ trail: tr } as any)),
    getPath: (d: any) => d.trail.map((p: TrailPoint)=>[p.lon,p.lat]), getWidth:1, getColor:[100,100,100]
  }));

  return (
    <DeckGL initialViewState={{longitude:0,latitude:20,zoom:2}} controller layers={layersGL}>
      <Map mapLib={import('maplibre-gl')} mapStyle="dark" />
    </DeckGL>
  );
}