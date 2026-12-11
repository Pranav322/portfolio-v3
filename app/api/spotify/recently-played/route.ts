import { getRecentlyPlayed, spotifyResponse } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export function GET() {
  return spotifyResponse(getRecentlyPlayed, { tracks: [] });
}
