'use client';
import { TrackEntity } from '@/lib/types/track';
export default function Topbar({data, lastUpdated}: {data: TrackEntity[], lastUpdated: string}){
  const counts = data.reduce((acc,d)=>(acc[d.domain]++, acc), {air:0,sea:0,space:0} as any);
  const sources = Array.from(new Set(data.map(d=>d.source)));
  return (
    <div className="panel flex justify-between items-center px-4 py-2">
      <div className="space-x-4">
        <span>✈️ Air: {counts.air}</span>
        <span>⛴️ Sea: {counts.sea}</span>
        <span>🛰️ Space: {counts.space}</span>
      </div>
      <div className="text-sm">
        <span>Last update: {new Date(lastUpdated).toLocaleTimeString()}</span>
        <span className="ml-4">Sources: {sources.map(s=><span key={s} className="badge">{s}</span>)}</span>
      </div>
    </div>
  );
}