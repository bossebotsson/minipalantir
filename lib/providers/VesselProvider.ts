import { TrackEntity } from '../types/track';

export interface VesselProvider {
  getVesselTracks(): Promise<TrackEntity[]>;
}

export class MockVesselProvider implements VesselProvider {
  async getVesselTracks(): Promise<TrackEntity[]> {
    const ships: TrackEntity[] = [];
    for (let i = 1; i <= 40; i++) {
      const lat = -80 + Math.random()*160;
      const lon = -180 + Math.random()*360;
      ships.push({
        id: `vessel-${i}`,
        source: 'mock-sea',
        domain: 'sea',
        label: `Vessel-${i}`,
        lat, lon,
        speed: parseFloat((Math.random()*15).toFixed(1)),
        heading: parseFloat((Math.random()*360).toFixed(0)),
        timestamp: new Date().toISOString(),
        status: 'underway',
      });
    }
    return ships;
  }
}