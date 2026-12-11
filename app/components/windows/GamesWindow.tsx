import { useState } from 'react';
import { IconDeviceGamepad2, IconPlayerPlay, IconArrowLeft } from '@tabler/icons-react';
import { WindowFrame, Tag } from '../ui/os';

interface GamesWindowProps {
  onClose: () => void;
}

const games = [
  {
    id: 'racing',
    title: 'Speed Racer',
    description: 'Dodge traffic, collect coins and chase your own high score. Arrow keys to steer.',
    tags: ['HTML5', 'Canvas'],
    src: '/games/racing/index.html',
  },
];

export function GamesWindow({ onClose }: GamesWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const game = games.find(g => g.id === selectedId);

  return (
    <WindowFrame
      title={game ? game.title : 'Games'}
      path={game ? `~/games/${game.id}` : '~/games'}
      icon={IconDeviceGamepad2}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={760}
      initialHeight={560}
      scroll={!game}
    >
      {game ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-10 shrink-0 items-center border-b border-line px-3">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[13px] text-ink-2 hover:bg-os-raised hover:text-ink-1 transition-colors duration-150"
            >
              <IconArrowLeft size={16} stroke={1.5} />
              All games
            </button>
          </div>
          <iframe src={game.src} title={game.title} className="min-h-0 w-full flex-1 border-none" />
        </div>
      ) : (
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <ul className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
            {games.map(g => (
              <li
                key={g.id}
                className="flex flex-col gap-3 rounded-xl border border-line bg-os-card p-5"
              >
                <div>
                  <h3 className="text-[14px] font-medium text-ink-1">{g.title}</h3>
                  <p className="mt-1 text-[13px] leading-5 text-ink-3">{g.description}</p>
                </div>
                <div className="flex gap-1.5">
                  {g.tags.map(t => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(g.id);
                    setIsMaximized(true);
                  }}
                  className="mt-1 inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[13px] font-medium text-[#141415] hover:brightness-110 active:scale-[0.98] transition-[filter,transform] duration-150"
                >
                  <IconPlayerPlay size={16} stroke={1.5} />
                  Play
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink-3">Opens full screen. Close the window to stop.</p>
        </div>
      )}
    </WindowFrame>
  );
}
