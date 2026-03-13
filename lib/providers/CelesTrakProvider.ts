import fetch from 'node-fetch';
import { TrackEntity, TrailPoint } from '../types/track';
import * as satellite from 'satellite.js';

export class CelesTrakProvider {
  private static cache: { timestamp: number; data: TrackEntity[] } | null = null;
  private static TTL = 10_000;
  private static GROUP_URLS: Record<string,string> = {
    visual: 'https://celestrak.com/NORAD/elements/visual.txt',
    stations: 'https://celestrak.com/NORAD/elements/stations.txt',
  };

  static async getSpaceTracks(groups: string[] = ['visual']): Promise<TrackEntity[]> {
    const now = Date.now();
    if (this.cache && now - this.cache.timestamp < this.TTL) return this.cache.data;

    const entries: { name: string; tle1: string; tle2: string }[] = [];
    for (const g of groups) {
      const url = this.GROUP_URLS[g]; if (!url) continue;
      const txt = await fetch(url).then(r => r.text());
      const lines = txt.split(/\r?\n/);
      for (let i = 0; i + 2 < lines.length; i += 3) {
        const name = lines[i].trim();
        const tle1 = lines[i+1].trim();
        const tle2 = lines[i+2].trim();
        entries.push({ name, tle1, tle2 });
      }
    }

    const data: TrackEntity[] = [];
    const nowDate = new Date();
    const gmst = satellite.gstime(nowDate);
    for (const { name, tle1, tle2 } of entries) {
      try {
        const satrec = satellite.twoline2satrec(tle1, tle2);
        const eci = satellite.propagate(satrec, nowDate).position;
        if (!eci) continue;
        const geo = satellite.eciToGeodetic(eci, gmst);
        const lat = satellite.degreesLat(geo.latitude);
        const lon = satellite.degreesLong(geo.longitude);
        const trail: TrailPoint[] = [];
        for (let m = 0; m <= 60; m += 5) {
          const dt = new Date(nowDate.getTime() + m*60_000);
          const pos = satellite.propagate(satrec, dt).position;
          if (!pos) continue;
          const gst = satellite.gstime(dt);
          const ll = satellite.eciToGeodetic(pos, gst);
          trail.push({ lat: satellite.degreesLat(ll.latitude), lon: satellite.degreesLong(ll.longitude), timestamp: dt.toISOString() });
        }
        data.push({ id: name, source: 'celestrak', domain: 'space', label: name, lat, lon, timestamp: nowDate.toISOString(), trail });
      } catch {};
    }
    this.cache = { timestamp: now, data };
    return data;
  }
}