import { NextResponse } from 'next/server';
import type { TrackEntity } from '@/lib/types/track';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const air = url.searchParams.get('air') !== 'false';
  const sea = url.searchParams.get('sea') !== 'false';
  const space = url.searchParams.get('space') !== 'false';
  const promises: Promise<TrackEntity[]>[] = [];
  if (air) promises.push(fetch(new URL('/api/air', url)).then(r => r.json()));
  if (sea) promises.push(fetch(new URL('/api/sea', url)).then(r => r.json()));
  if (space) promises.push(fetch(new URL('/api/space', url)).then(r => r.json()));
  const results = await Promise.all(promises);
  const merged = results.flat();
  return NextResponse.json(merged);
}