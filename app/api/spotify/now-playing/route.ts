import { getNowPlaying, spotifyResponse } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export function GET() {
  return spotifyResponse(getNowPlaying, { isPlaying: false });
}
