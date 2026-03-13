export type Domain = 'air' | 'sea' | 'space';

export interface TrailPoint {
  lat: number;
  lon: number;
  timestamp: string;
}

export interface TrackEntity {
  id: string;
  source: string;
  domain: Domain;
  label: string;
  lat: number;
  lon: number;
  altitude?: number;
  speed?: number;
  heading?: number;
  timestamp: string;
  status?: string;
  category?: string;
  trail?: TrailPoint[];
  metadata?: Record<string, unknown>;
}