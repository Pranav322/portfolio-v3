// One-time flow to get SPOTIFY_REFRESH_TOKEN: open /spotify-auth, approve, copy the token.
// Spotify rejects "localhost" redirect URIs; use the loopback IP (http://127.0.0.1:<port>/...)
// and register the exact same URI in the Spotify developer dashboard.
export const SPOTIFY_REDIRECT_URI =
  process.env.SPOTIFY_REDIRECT_URI ?? 'http://127.0.0.1:3000/api/spotify/callback';

const scopes = [
  'user-read-recently-played',
  'user-top-read',
  'user-read-currently-playing',
  'user-read-playback-state',
  'playlist-read-private',
].join(' ');

// Built by hand with %20 between scopes: URLSearchParams would encode spaces as "+",
// which Spotify's authorize endpoint does not reliably accept.
const params: Record<string, string> = {
  client_id: process.env.SPOTIFY_CLIENT_ID ?? '',
  response_type: 'code',
  redirect_uri: SPOTIFY_REDIRECT_URI,
  scope: scopes,
  show_dialog: 'true',
};
export const SPOTIFY_AUTH_URL =
  'https://accounts.spotify.com/authorize?' +
  Object.entries(params)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&');
