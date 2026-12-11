import React, { useState, useCallback, memo } from 'react';
import {
  IconSettings,
  IconUpload,
  IconWallpaper,
  IconPalette,
  IconCheck,
} from '@tabler/icons-react';
import Image from 'next/image';
import { WindowFrame } from '../ui/os';
import { useTheme } from '../../contexts/ThemeContext';

interface SettingsWindowProps {
  onClose: () => void;
  onWallpaperChange: (wallpaper: string) => void;
}

type SettingsTab = 'wallpaper' | 'theme';

const settingsTabs: { id: SettingsTab; label: string; icon: typeof IconWallpaper }[] = [
  { id: 'wallpaper', label: 'Wallpaper', icon: IconWallpaper },
  { id: 'theme', label: 'Accent', icon: IconPalette },
];

type PresetWallpaper = {
  id: number;
  name: string;
  url: string;
};

const presetWallpapers: PresetWallpaper[] = [
  // Empty url = the default dotted black desktop
  { id: 0, name: 'Dotted', url: '' },
  { id: 1, name: 'Ice mountains', url: '/wallpapers/matrix2.webp' },
  { id: 2, name: 'Nature', url: '/wallpapers/matrix.webp' },
  { id: 3, name: 'Spring', url: '/wallpapers/matrix4.webp' },
  { id: 5, name: 'Anime', url: '/wallpapers/matrix5.webp' },
];

const WallpaperCard = memo(function WallpaperCard({
  wp,
  selected,
  onSelect,
}: {
  wp: PresetWallpaper;
  selected: boolean;
  onSelect: (wp: PresetWallpaper) => void;
}) {
  return (
    <button type="button" onClick={() => onSelect(wp)} className="group text-left">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-lg ring-1 transition-shadow duration-150 ${
          selected ? 'ring-2 ring-accent' : 'ring-line group-hover:ring-ink-3'
        }`}
      >
        {wp.url ? (
          <Image
            src={wp.url}
            alt={wp.name}
            fill
            sizes="(max-width: 768px) 50vw, 240px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-black bg-dot-white/[0.25]" />
        )}
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-2">
        {wp.name}
        {selected && <IconCheck size={14} stroke={1.5} className="text-accent" />}
      </p>
    </button>
  );
});

export function SettingsWindow({ onClose, onWallpaperChange }: SettingsWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeTab, setActiveTab] = useState<SettingsTab>('wallpaper');
  const [selectedWallpaper, setSelectedWallpaper] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : (localStorage.getItem('portfolio-wallpaper') ?? '')
  );
  const { currentTheme, setTheme, themes } = useTheme();

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setSelectedWallpaper(result);
        onWallpaperChange?.(result);
      };
      reader.readAsDataURL(file);
    },
    [onWallpaperChange]
  );

  const handlePresetSelect = useCallback(
    (wallpaper: PresetWallpaper) => {
      setSelectedWallpaper(wallpaper.url);
      onWallpaperChange?.(wallpaper.url);
    },
    [onWallpaperChange]
  );

  return (
    <WindowFrame
      title="Settings"
      path={`~/settings/${activeTab === 'theme' ? 'accent' : 'wallpaper'}`}
      icon={IconSettings}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={820}
      initialHeight={560}
      scroll={false}
    >
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <nav
          aria-label="Settings sections"
          className="shrink-0 border-b border-line bg-os-sunk p-2 md:w-[200px] md:border-b-0 md:border-r"
        >
          <ul className="flex gap-1 md:flex-col">
            {settingsTabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-[13px] transition-colors duration-150 ${
                      active
                        ? 'bg-os-raised text-ink-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                        : 'text-ink-2 hover:bg-os-card hover:text-ink-1'
                    }`}
                  >
                    <Icon size={16} stroke={1.5} className={active ? 'text-ink-1' : 'text-ink-3'} />
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-h-0 flex-1 overflow-y-auto custom-scrollbar mobile-hide-scrollbar px-5 py-6 sm:px-8">
          {activeTab === 'wallpaper' ? (
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-medium text-ink-1">Wallpaper</h2>
                <p className="mt-1 text-[13px] text-ink-3">Shown behind the desktop icons</p>
              </div>
              <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))]">
                {presetWallpapers.map(wp => (
                  <WallpaperCard
                    key={wp.id}
                    wp={wp}
                    selected={selectedWallpaper === wp.url}
                    onSelect={handlePresetSelect}
                  />
                ))}
              </div>
              <label className="flex h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-dashed border-line px-4 text-[13px] text-ink-2 hover:bg-os-card hover:text-ink-1 transition-colors duration-150 focus-within:ring-2 focus-within:ring-accent">
                <IconUpload size={16} stroke={1.5} className="text-ink-3" />
                Use your own image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-medium text-ink-1">Accent</h2>
                <p className="mt-1 text-[13px] text-ink-3">
                  Used for links, the current selection and focus rings
                </p>
              </div>
              <ul className="space-y-1">
                {themes.map(theme => {
                  const active = currentTheme.id === theme.id;
                  return (
                    <li key={theme.id}>
                      <button
                        type="button"
                        onClick={() => setTheme(theme.id)}
                        aria-pressed={active}
                        className={`flex h-12 w-full items-center gap-3 rounded-lg px-3 text-left transition-colors duration-150 ${
                          active ? 'bg-os-raised' : 'hover:bg-os-card'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-full ring-1 ring-line"
                          style={{ backgroundColor: `rgb(${theme.accent})` }}
                        />
                        <span className="flex-1">
                          <span className="block text-[13px] text-ink-1">{theme.name}</span>
                          <span className="block text-xs text-ink-3">{theme.description}</span>
                        </span>
                        {active && <IconCheck size={16} stroke={1.5} className="text-ink-1" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </WindowFrame>
  );
}
