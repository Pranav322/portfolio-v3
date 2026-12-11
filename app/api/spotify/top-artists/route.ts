import { getTopArtists, spotifyResponse } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export function GET() {
  return spotifyResponse(getTopArtists, { artists: [] });
}
