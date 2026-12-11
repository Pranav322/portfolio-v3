// Server component: SPOTIFY_CLIENT_ID is a server-only env var, so the link must be built
// on the server. As a client component it rendered client_id=undefined.
import { SPOTIFY_AUTH_URL } from '../api/spotify/auth';

export const dynamic = 'force-dynamic';

export default function SpotifyAuth() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <a
        href={SPOTIFY_AUTH_URL}
        className="px-4 py-2 bg-[#1DB954] text-white rounded-full hover:bg-[#1ed760] transition-colors"
      >
        Connect Spotify
      </a>
    </div>
  );
}
