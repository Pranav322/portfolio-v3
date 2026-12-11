import { useEffect, useState } from 'react';

export interface NowPlayingData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}
export interface TrackData {
  title: string;
  artist: string;
  url: string;
  albumImageUrl?: string;
  playedAt?: string;
}
export interface ArtistData {
  name: string;
  image: string;
  genres: string[];
  url: string;
}
export interface PlaylistData {
  name: string;
  image: string;
  tracks: number;
  url: string;
}

type Envelope<T> = T & { available?: boolean };

/**
 * Fetch one /api/spotify/* route. Never throws: on failure `available` is false and
 * `data` is null, so the UI can show an offline state instead of crashing.
 */
export function useSpotify<T extends object>(path: string, refreshMs?: number) {
  const [data, setData] = useState<T | null>(null);
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(`/api/spotify/${path}`, { cache: 'no-store' });
        const json = (await res.json()) as Envelope<T>;
        if (cancelled) return;
        setAvailable(res.ok && json?.available !== false);
        setData(json);
      } catch {
        if (!cancelled) setAvailable(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    const id = refreshMs ? setInterval(load, refreshMs) : undefined;
    return () => {
      cancelled = true;
      if (id) clearInterval(id);
    };
  }, [path, refreshMs]);

  return { data, available, loading };
}

/** "3m ago", "2h ago", "4d ago" from an ISO timestamp. */
export function timeAgo(iso?: string) {
  if (!iso) return '';
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (Number.isNaN(minutes)) return '';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}
