const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;
const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const API = 'https://api.spotify.com/v1';

interface Track {
  title: string;
  artist: string;
  albumImageUrl?: string;
  url: string;
  playedAt: string;
}

type SpotifyImage = { url: string; width?: number | null };

/** Smallest image at least `min` px wide (Spotify lists 640, 300, 64). Thumbnails don't need 640px. */
function pickImage(images: SpotifyImage[] | undefined, min = 160): string {
  if (!images?.length) return '';
  const sized = [...images].sort((a, b) => (a.width ?? 0) - (b.width ?? 0));
  return (sized.find(i => (i.width ?? 0) >= min) ?? sized[sized.length - 1]).url;
}

class SpotifyUnavailableError extends Error {}

let cachedTokenPromise: Promise<{ access_token: string }> | null = null;
let tokenExpirationTime = 0;

async function getAccessToken() {
  if (!client_id || !client_secret || !refresh_token) {
    throw new SpotifyUnavailableError('Spotify credentials are not configured');
  }

  if (cachedTokenPromise && (tokenExpirationTime === 0 || Date.now() < tokenExpirationTime)) {
    return cachedTokenPromise;
  }

  tokenExpirationTime = 0; // pending state
  const basic = Buffer.from(`${client_id}:${client_secret}`).toString('base64');

  cachedTokenPromise = fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token }),
  })
    .then(async response => {
      if (!response.ok) {
        throw new SpotifyUnavailableError(
          `Spotify token refresh failed: ${response.status} ${await response.text()}`
        );
      }
      const data = await response.json();
      tokenExpirationTime = Date.now() + (data.expires_in || 3600) * 1000 - 60000;
      return data;
    })
    .catch(error => {
      cachedTokenPromise = null;
      tokenExpirationTime = 0;
      throw error;
    });

  return cachedTokenPromise;
}

/** GET a Spotify Web API path. Returns null for 204 No Content, throws on any error status. */
async function spotifyGet(path: string): Promise<any | null> {
  const { access_token } = await getAccessToken();
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${access_token}` },
    cache: 'no-store',
  });
  if (response.status === 204) return null;
  if (!response.ok) {
    throw new SpotifyUnavailableError(`Spotify ${path} failed: ${response.status}`);
  }
  return response.json();
}

const artistNames = (artists: any[] | undefined) =>
  (artists ?? [])
    .map(a => a?.name)
    .filter(Boolean)
    .join(', ');

export async function getNowPlaying() {
  const song = await spotifyGet('/me/player/currently-playing');
  if (!song?.item) return { isPlaying: false };

  return {
    isPlaying: Boolean(song.is_playing),
    title: song.item.name,
    artist: artistNames(song.item.artists),
    album: song.item.album?.name ?? '',
    albumImageUrl: pickImage(song.item.album?.images),
    songUrl: song.item.external_urls?.spotify ?? '#',
  };
}

export async function getTopTracks() {
  const data = await spotifyGet('/me/top/tracks?limit=10&time_range=short_term');
  return {
    tracks: (data?.items ?? []).map((track: any) => ({
      title: track.name,
      artist: artistNames(track.artists),
      url: track.external_urls?.spotify ?? '#',
      albumImageUrl: pickImage(track.album?.images),
    })),
  };
}

export async function getTopArtists() {
  const data = await spotifyGet('/me/top/artists?limit=8');
  return {
    artists: (data?.items ?? []).map((artist: any) => ({
      name: artist.name,
      image: pickImage(artist.images),
      genres: artist.genres ?? [],
      url: artist.external_urls?.spotify ?? '#',
    })),
  };
}

export async function getPlaylists() {
  const data = await spotifyGet('/me/playlists?limit=10');
  return {
    playlists: (data?.items ?? []).filter(Boolean).map((playlist: any) => ({
      name: playlist.name,
      image: pickImage(playlist.images),
      tracks: playlist.tracks?.total ?? playlist.items?.total ?? 0,
      url: playlist.external_urls?.spotify ?? '#',
    })),
  };
}

export async function getRecentlyPlayed(): Promise<{ tracks: Track[] }> {
  const data = await spotifyGet('/me/player/recently-played?limit=5');
  return {
    tracks: (data?.items ?? []).map((item: any) => ({
      title: item.track?.name ?? '',
      artist: artistNames(item.track?.artists),
      albumImageUrl: pickImage(item.track?.album?.images),
      url: item.track?.external_urls?.spotify ?? '#',
      playedAt: item.played_at,
    })),
  };
}

/**
 * Wrap a getter for an API route: always responds with JSON in the shape the UI expects,
 * so a Spotify outage shows an empty state instead of crashing the client.
 */
export async function spotifyResponse<T extends object>(getter: () => Promise<T>, fallback: T) {
  try {
    return Response.json({ available: true, ...(await getter()) });
  } catch (error) {
    console.error('[spotify]', error instanceof Error ? error.message : error);
    return Response.json({ available: false, ...fallback }, { status: 503 });
  }
}
