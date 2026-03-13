import { NextResponse } from 'next/server';
import type { TrackEntity } from '@/lib/types/track';
import { CelesTrakProvider } from '@/lib/providers/CelesTrakProvider';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const groups = url.searchParams.get('groups')?.split(',') || ['visual'];
    const data: TrackEntity[] = await CelesTrakProvider.getSpaceTracks(groups);
    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json([], { status: 502 });
  }
}