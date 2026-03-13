import fetch from 'node-fetch';
import { TrackEntity } from '../types/track';

export class OpenSkyProvider {
  private static cache: { timestamp: number; data: TrackEntity[] } | null = null;
  private static CACHE_TTL = 10 * 1000;

  static async getAirtracks(): Promise<TrackEntity[]> {
    const now = Date.now();
    if (this.cache && now - this.cache.timestamp < this.CACHE_TTL) {
      return this.cache.data;
    }
    const resp = await fetch('https://opensky-network.org/api/states/all');
    if (!resp.ok) throw new Error(`OpenSky error ${resp.status}`);
    const json = await resp.json();
    const states: any[] = json.states || [];
    const tracks = states.map(s => {
      const [icao24, callsign, , , , , lon, lat, baro_altitude, , velocity, heading, , , ,] = s;
      if (lat == null || lon == null) return null;
      return {
        id: String(icao24),
        source: 'opensky',
        domain: 'air',
        label: callsign?.trim() || `ICAO ${icao24}`,
        lat: lat,
        lon: lon,
        altitude: baro_altitude ?? undefined,
        speed: velocity ?? undefined,
        heading: heading ?? undefined,
        timestamp: new Date((s[3] || s[4]) * 1000).toISOString(),
      } as TrackEntity;
    }).filter((t): t is TrackEntity => Boolean(t));
    this.cache = { timestamp: now, data: tracks };
    return tracks;
  }
}