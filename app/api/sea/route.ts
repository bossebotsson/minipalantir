import { NextResponse } from 'next/server';
import type { TrackEntity } from '@/lib/types/track';
import { MockVesselProvider } from '@/lib/providers/VesselProvider';

const provider = new MockVesselProvider();
export async function GET() {
  try {
    const data: TrackEntity[] = await provider.getVesselTracks();
    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json([], { status: 502 });
  }
}