import { NextResponse } from 'next/server';
import { OpenSkyProvider } from '@/lib/providers/OpenSkyProvider';
import type { TrackEntity } from '@/lib/types/track';

export async function GET() {
  try {
    const data: TrackEntity[] = await OpenSkyProvider.getAirtracks();
    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json([], { status: 502 });
  }
}