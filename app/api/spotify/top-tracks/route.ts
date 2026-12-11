import { getTopTracks, spotifyResponse } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export function GET() {
  return spotifyResponse(getTopTracks, { tracks: [] });
}
