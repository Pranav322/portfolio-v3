import { useMemo, useState } from 'react';
import { IconBrandSpotify, IconMusic, IconPlaylist } from '@tabler/icons-react';
import { WindowFrame, Section, EmptyState } from '../ui/os';
import {
  useSpotify,
  timeAgo,
  type NowPlayingData,
  type TrackData,
  type ArtistData,
  type PlaylistData,
} from '../spotify/useSpotify';

interface SpotifyWindowProps {
  onClose: () => void;
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Cover({ src, alt, className }: { src?: string; alt: string; className: string }) {
  return src ? (
    <img
      src={src}
      alt={alt}
      decoding="async"
      className={`object-cover bg-os-raised ${className}`}
    />
  ) : (
    <div className={`flex items-center justify-center bg-os-raised text-ink-3 ${className}`}>
      <IconMusic size={16} stroke={1.5} />
    </div>
  );
}

function SkeletonRows({ count }: { count: number }) {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-10 rounded-lg bg-os-card" />
      ))}
    </div>
  );
}

/** The one rich moment: whatever is playing, or the last thing that played. */
function NowPlaying({ recent }: { recent: TrackData | undefined }) {
  const { data, loading } = useSpotify<NowPlayingData>('now-playing', 30000);
  const playing = data?.isPlaying && data.title;
  const track = playing
    ? {
        title: data!.title!,
        artist: data!.artist ?? '',
        image: data!.albumImageUrl,
        url: data!.songUrl,
      }
    : recent
      ? { title: recent.title, artist: recent.artist, image: recent.albumImageUrl, url: recent.url }
      : null;

  if (loading) return <div className="h-[120px] rounded-xl bg-os-card" aria-hidden />;
  if (!track) return null;

  return (
    <a
      href={track.url}
      {...ext}
      className="group flex items-center gap-5 rounded-xl border border-line bg-os-card p-4 hover:bg-os-raised transition-colors duration-150"
    >
      <Cover src={track.image} alt="" className="h-[88px] w-[88px] shrink-0 rounded-lg" />
      <div className="min-w-0">
        <p className="flex items-center gap-2 font-mono text-xs text-ink-3">
          {playing ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Playing now
            </>
          ) : (
            <>Last played {timeAgo(recent?.playedAt)}</>
          )}
        </p>
        <p className="mt-1.5 truncate text-[17px] font-medium text-ink-1">{track.title}</p>
        <p className="truncate text-[13px] text-ink-2">{track.artist}</p>
      </div>
    </a>
  );
}

export function SpotifyWindow({ onClose }: SpotifyWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const tracks = useSpotify<{ tracks: TrackData[] }>('top-tracks');
  const artists = useSpotify<{ artists: ArtistData[] }>('top-artists');
  const playlists = useSpotify<{ playlists: PlaylistData[] }>('playlists');
  const recent = useSpotify<{ tracks: TrackData[] }>('recently-played');

  const topTracks = tracks.data?.tracks ?? [];
  const topArtists = useMemo(() => artists.data?.artists ?? [], [artists.data]);
  const lists = playlists.data?.playlists ?? [];
  const recentTracks = recent.data?.tracks ?? [];

  const genres = useMemo(() => {
    const count = new Map<string, number>();
    topArtists.forEach(a => (a.genres ?? []).forEach(g => count.set(g, (count.get(g) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [topArtists]);

  const loading = tracks.loading || artists.loading;
  const offline =
    !loading &&
    !tracks.available &&
    !artists.available &&
    !recent.available &&
    !playlists.available;

  return (
    <WindowFrame
      title="Spotify"
      path="~/pranav/listening"
      icon={IconBrandSpotify}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={860}
      initialHeight={640}
    >
      <div className="px-5 py-6 sm:px-8 sm:py-8">
        {offline ? (
          <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
            <IconBrandSpotify size={24} stroke={1.5} className="text-ink-3" />
            <p className="mt-3 text-[14px] text-ink-1">Spotify isn&apos;t answering right now</p>
            <p className="mt-1 max-w-[320px] text-[13px] leading-5 text-ink-3">
              The connection to Pranav&apos;s account is down. Everything else on this desktop still
              works.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            <NowPlaying recent={recentTracks[0]} />

            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <Section title="On repeat" meta="last 4 weeks">
                {tracks.loading ? (
                  <SkeletonRows count={6} />
                ) : topTracks.length === 0 ? (
                  <EmptyState title="No top tracks yet" />
                ) : (
                  <ol className="space-y-0.5">
                    {topTracks.map((t, i) => (
                      <li key={t.url + i}>
                        <a
                          href={t.url}
                          {...ext}
                          className="flex items-center gap-3 rounded-lg px-2 py-1.5 -mx-2 hover:bg-os-card transition-colors duration-150"
                        >
                          <span className="w-5 text-right font-mono text-xs text-ink-3 tabular-nums">
                            {i + 1}
                          </span>
                          <Cover
                            src={t.albumImageUrl}
                            alt=""
                            className="h-9 w-9 shrink-0 rounded"
                          />
                          <span className="min-w-0">
                            <span className="block truncate text-[13px] text-ink-1">{t.title}</span>
                            <span className="block truncate text-xs text-ink-3">{t.artist}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </Section>

              <div className="space-y-10">
                <Section title="Top artists">
                  {artists.loading ? (
                    <SkeletonRows count={4} />
                  ) : topArtists.length === 0 ? (
                    <EmptyState title="No top artists yet" />
                  ) : (
                    <ul className="space-y-0.5">
                      {topArtists.map((a, i) => (
                        <li key={`${a.url ?? a.name}-${i}`}>
                          <a
                            href={a.url}
                            {...ext}
                            className="flex items-center gap-3 rounded-lg px-2 py-1.5 -mx-2 hover:bg-os-card transition-colors duration-150"
                          >
                            <Cover src={a.image} alt="" className="h-9 w-9 shrink-0 rounded-full" />
                            <span className="min-w-0">
                              <span className="block truncate text-[13px] text-ink-1">
                                {a.name}
                              </span>
                              {(a.genres?.length ?? 0) > 0 && (
                                <span className="block truncate text-xs text-ink-3">
                                  {a.genres.slice(0, 2).join(', ')}
                                </span>
                              )}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </Section>

                {genres.length > 0 && (
                  <Section title="Genres">
                    <ul className="space-y-1.5">
                      {genres.map(([g, n]) => (
                        <li key={g} className="flex items-center gap-3">
                          <span className="w-32 truncate text-[13px] text-ink-2">{g}</span>
                          <span className="h-1 flex-1 rounded-full bg-os-raised">
                            <span
                              className="block h-1 rounded-full bg-accent/70"
                              style={{ width: `${(n / genres[0][1]) * 100}%` }}
                            />
                          </span>
                          <span className="w-4 text-right font-mono text-xs text-ink-3 tabular-nums">
                            {n}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                )}
              </div>
            </div>

            {recentTracks.length > 0 && (
              <Section title="Recently played">
                <ul className="divide-y divide-line border-y border-line">
                  {recentTracks.map((t, i) => (
                    <li key={(t.playedAt ?? '') + i}>
                      <a
                        href={t.url}
                        {...ext}
                        className="flex items-center gap-3 py-2 hover:text-ink-1 transition-colors duration-150"
                      >
                        <Cover src={t.albumImageUrl} alt="" className="h-8 w-8 shrink-0 rounded" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] text-ink-1">{t.title}</span>
                          <span className="block truncate text-xs text-ink-3">{t.artist}</span>
                        </span>
                        <span className="font-mono text-xs text-ink-3 tabular-nums">
                          {timeAgo(t.playedAt)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {lists.length > 0 && (
              <Section title="Playlists" meta={`${lists.length}`}>
                <div className="grid gap-2 grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
                  {lists.map((p, i) => (
                    <a
                      key={`${p.url ?? p.name}-${i}`}
                      href={p.url}
                      {...ext}
                      className="flex items-center gap-3 rounded-lg border border-line p-2 hover:bg-os-card transition-colors duration-150"
                    >
                      {p.image ? (
                        <Cover src={p.image} alt="" className="h-10 w-10 shrink-0 rounded" />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-os-raised text-ink-3">
                          <IconPlaylist size={16} stroke={1.5} />
                        </div>
                      )}
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] text-ink-1">{p.name}</span>
                        <span className="block font-mono text-xs text-ink-3">
                          {p.tracks} tracks
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </div>
    </WindowFrame>
  );
}
