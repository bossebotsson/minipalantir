'use client';
import { TrackEntity } from '@/lib/types/track';
export default function DetailPanel({entity}: {entity: TrackEntity | null}){
  if(!entity) return <div className="panel w-64 p-4">No selection</div>;
  return (
    <div className="panel w-64 p-4 overflow-auto">
      <h2 className="text-xl mb-2">{entity.label}</h2>
      <p>Domain: {entity.domain}</p>
      <p>Speed: {entity.speed?.toFixed(1)} m/s</p>
      <p>Heading: {entity.heading?.toFixed(0)}°</p>
      <p>Timestamp: {new Date(entity.timestamp).toLocaleString()}</p>
      {entity.altitude && <p>Altitude: {entity.altitude.toFixed(0)} m</p>}
    </div>
  );
}