import { getPlaylists, spotifyResponse } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export function GET() {
  return spotifyResponse(getPlaylists, { playlists: [] });
}
