import { useState, useRef, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';

// Hook to detect device types
const useDeviceType = () => {
  const [deviceType, setDeviceType] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const checkDeviceType = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setDeviceType('mobile');
      } else if (width < 1024) {
        setDeviceType('tablet');
      } else {
        setDeviceType('desktop');
      }
    };

    const handleResize = () => {
      clearTimeout(timeoutId);
      // Debounce resize to prevent excessive state updates
      timeoutId = setTimeout(checkDeviceType, 100);
    };

    checkDeviceType();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return deviceType;
};

import {
  IconFolder,
  IconUser,
  IconTools,
  IconBook,
  IconBrowser,
  IconSettings,
  IconBrandSpotify,
  IconFileText,
  IconBriefcase,
  IconMessageCircle,
} from '@tabler/icons-react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Loading skeleton for lazy-loaded windows
const WindowLoadingSkeleton = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
    <div className="flex items-center gap-2.5 h-10 px-4 rounded-lg bg-os-card border border-line">
      <div className="w-3.5 h-3.5 border-[1.5px] border-ink-3 border-t-ink-1 rounded-full animate-spin" />
      <span className="text-ink-2 text-[13px]">Opening</span>
    </div>
  </div>
);

const AboutWindow = dynamic(() => import('../windows/AboutWindow'), {
  ssr: false,
  loading: () => <WindowLoadingSkeleton />,
});
const BooksWindow = dynamic(() => import('../windows/BooksWindow').then(mod => mod.BooksWindow), {
  ssr: false,
  loading: () => <WindowLoadingSkeleton />,
});
const ProjectsWindow = dynamic(
  () => import('../windows/ProjectsWindow').then(mod => mod.ProjectsWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);
const BrowserWindow = dynamic(
  () => import('../windows/BrowserWindow').then(mod => mod.BrowserWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);
const SkillsWindow = dynamic(
  () => import('../windows/SkillsWindow').then(mod => mod.SkillsWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);
const SettingsWindow = dynamic(
  () => import('../windows/SettingsWindow').then(mod => mod.SettingsWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);
const SpotifyWindow = dynamic(
  () => import('../windows/SpotifyWindow').then(mod => mod.SpotifyWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);
const PdfWindow = dynamic(() => import('../windows/PdfWindow').then(mod => mod.PdfWindow), {
  ssr: false,
  loading: () => <WindowLoadingSkeleton />,
});
const ExperienceWindow = dynamic(() => import('../windows/ExperienceWindow'), {
  ssr: false,
  loading: () => <WindowLoadingSkeleton />,
});
const PranavChatWindow = dynamic(
  () => import('../windows/PranavChatWindow').then(mod => mod.PranavChatWindow),
  {
    ssr: false,
    loading: () => <WindowLoadingSkeleton />,
  }
);

// Prefetch map: icon name -> import function to warm webpack chunk cache
const prefetchMap: Record<string, () => Promise<unknown>> = {
  'About Me': () => import('../windows/AboutWindow'),
  Books: () => import('../windows/BooksWindow'),
  Projects: () => import('../windows/ProjectsWindow'),
  Skills: () => import('../windows/SkillsWindow'),
  Settings: () => import('../windows/SettingsWindow'),
  Browser: () => import('../windows/BrowserWindow'),
  'My Spotify': () => import('../windows/SpotifyWindow'),
  Resume: () => import('../windows/PdfWindow'),
  Experience: () => import('../windows/ExperienceWindow'),
  'Pranav AI': () => import('../windows/PranavChatWindow'),
};

const prefetchedSet = new Set<string>();
const handlePrefetch = (iconName: string) => {
  if (prefetchedSet.has(iconName)) return;
  prefetchedSet.add(iconName);
  prefetchMap[iconName]?.();
};

export function DesktopIcons({
  onWallpaperChange,
}: {
  onWallpaperChange?: (wallpaper: string) => void;
}) {
  const deviceType = useDeviceType();
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [showBooks, setShowBooks] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showBrowser, setShowBrowser] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showPdf, setShowPdf] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSpotify, setShowSpotify] = useState(false);
  const [showExperience, setShowExperience] = useState(false);
  const [showPranavChat, setShowPranavChat] = useState(false);
  const [clickHelpIcon, setClickHelpIcon] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ top: number; left: number } | null>(
    null
  );
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const openApp = (iconName: string, action?: () => void) => {
    if (action) {
      action();
    } else {
      if (iconName === 'About Me') {
        setShowAbout(true);
      } else if (iconName === 'Books') {
        setShowBooks(true);
      } else if (iconName === 'Projects') {
        setShowProjects(true);
      } else if (iconName === 'Skills') {
        setShowSkills(true);
      } else if (iconName === 'Settings') {
        setShowSettings(true);
      } else if (iconName === 'Spotify') {
        setShowSpotify(true);
      } else if (iconName === 'Experience') {
        setShowExperience(true);
      } else if (iconName === 'Pranav AI') {
        setShowPranavChat(true);
      }
    }
  };

  const handleIconClick = (
    e: React.MouseEvent | React.KeyboardEvent,
    iconName: string,
    action?: () => void
  ) => {
    const isKeyboard = (e as React.MouseEvent).detail === 0;

    if (deviceType === 'mobile' || deviceType === 'tablet' || isKeyboard) {
      openApp(iconName, action);
      setSelectedIcon(null);
      setClickHelpIcon(null);
      setTooltipPosition(null);
      return;
    }

    if (selectedIcon === iconName) {
      openApp(iconName, action);
      setSelectedIcon(null);
      setClickHelpIcon(null);
      setTooltipPosition(null);
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    } else {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setTooltipPosition({ top: rect.top, left: rect.left });
      setSelectedIcon(iconName);
      setClickHelpIcon(iconName);
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
      clickTimeoutRef.current = setTimeout(() => {
        setSelectedIcon(null);
        setClickHelpIcon(null);
        setTooltipPosition(null);
      }, 650);
    }
  };

  const icons = useMemo(
    () => [
      {
        name: 'About Me',
        icon: <IconUser size={22} stroke={1.5} />,
      },
      {
        name: 'Resume',
        icon: <IconFileText size={22} stroke={1.5} />,
        action: () => {
          setShowPdf(true);
        },
      },
      {
        name: 'Projects',
        icon: <IconFolder size={22} stroke={1.5} />,
      },
      {
        name: 'Skills',
        icon: <IconTools size={22} stroke={1.5} />,
      },
      {
        name: 'Experience',
        icon: <IconBriefcase size={22} stroke={1.5} />,
      },
      {
        name: 'Books',
        icon: <IconBook size={22} stroke={1.5} />,
      },
      {
        name: 'Browser',
        icon: <IconBrowser size={22} stroke={1.5} />,
        action: () => setShowBrowser(true),
      },
      {
        name: 'Settings',
        icon: <IconSettings size={22} stroke={1.5} />,
      },
      {
        name: 'My Spotify',
        icon: <IconBrandSpotify size={22} stroke={1.5} />,
        action: () => setShowSpotify(true),
      },
      {
        name: 'Pranav AI',
        icon: <IconMessageCircle size={22} stroke={1.5} />,
      },
    ],
    []
  );

  // Get layout classes based on device type
  const getLayoutClasses = () => {
    switch (deviceType) {
      case 'mobile':
        return 'flex flex-wrap gap-3 max-w-[calc(100vw-1rem)]';
      case 'tablet':
        return 'flex flex-wrap gap-4 max-w-[calc(100vw-2rem)]';
      case 'desktop':
      default:
        return 'flex h-[calc(100vh-2rem)] flex-col flex-wrap content-start gap-x-4 gap-y-3';
    }
  };

  // Get icon container classes based on device type
  const getIconContainerClasses = () => {
    switch (deviceType) {
      case 'mobile':
        return 'w-16 flex-shrink-0';
      case 'tablet':
        return 'w-20 flex-shrink-0';
      case 'desktop':
      default:
        return 'w-20';
    }
  };

  // Get text size classes based on device type
  const getTextSizeClasses = () => {
    switch (deviceType) {
      case 'mobile':
        return 'text-xs';
      case 'tablet':
        return 'text-sm';
      case 'desktop':
      default:
        return 'text-sm';
    }
  };

  return (
    <>
      <div
        className={`fixed z-30 ${
          deviceType === 'desktop'
            ? 'left-4 top-4'
            : deviceType === 'tablet'
              ? 'left-3 top-4'
              : 'left-2 top-4'
        }`}
      >
        {deviceType === 'desktop' ? (
          <div className={getLayoutClasses()}>
            {icons.map(icon => (
              <motion.button
                type="button"
                aria-label={icon.name}
                key={icon.name}
                className={`group flex flex-col items-center gap-1 cursor-pointer touch-target tap-feedback bg-transparent border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg ${getIconContainerClasses()} ${selectedIcon === icon.name ? 'bg-white/10 p-2' : 'p-2'}`}
                onClick={e => handleIconClick(e, icon.name, icon.action)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openApp(icon.name, icon.action);
                  }
                }}
                onMouseEnter={() => handlePrefetch(icon.name)}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.12 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/35 text-accent backdrop-blur-md transition-colors duration-150 group-hover:bg-black/50">
                  {icon.icon}
                </div>
                <span
                  className={`${getTextSizeClasses()} text-ink-1 text-center leading-4 px-1 w-full pointer-events-none [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]`}
                >
                  {icon.name}
                </span>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className={getLayoutClasses()}>
            {icons.map(icon => (
              <motion.button
                type="button"
                aria-label={icon.name}
                key={icon.name}
                className={`group flex flex-col items-center gap-1 cursor-pointer touch-target tap-feedback bg-transparent border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg ${getIconContainerClasses()} ${selectedIcon === icon.name ? 'bg-white/10 p-2' : 'p-2'}`}
                onClick={e => handleIconClick(e, icon.name, icon.action)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openApp(icon.name, icon.action);
                  }
                }}
                onMouseEnter={() => handlePrefetch(icon.name)}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.12 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/35 text-accent backdrop-blur-md transition-colors duration-150 group-hover:bg-black/50">
                  {icon.icon}
                </div>
                <span
                  className={`${getTextSizeClasses()} text-ink-1 text-center leading-4 px-1 w-full pointer-events-none [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]`}
                >
                  {icon.name}
                </span>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {clickHelpIcon && deviceType === 'desktop' && tooltipPosition && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-40 flex items-center gap-2 px-3 h-8 bg-os-card text-ink-2 text-xs rounded-lg border border-line shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            style={{
              left: `clamp(1rem, ${tooltipPosition.left + 120}px, calc(100vw - 300px))`,
              top: Math.max(20, tooltipPosition.top - 50),
            }}
          >
            <span>Double-click to open</span>
          </motion.div>
        )}
      </AnimatePresence>

      {showAbout && <AboutWindow onClose={() => setShowAbout(false)} />}
      {showBooks && <BooksWindow onClose={() => setShowBooks(false)} />}
      {showProjects && <ProjectsWindow onClose={() => setShowProjects(false)} />}
      {showSkills && <SkillsWindow onClose={() => setShowSkills(false)} />}
      {showSettings && (
        <SettingsWindow
          onClose={() => setShowSettings(false)}
          onWallpaperChange={onWallpaperChange!}
        />
      )}
      {showBrowser && (
        <BrowserWindow
          initialUrl="https://iframee.vercel.app"
          onClose={() => setShowBrowser(false)}
        />
      )}
      {showSpotify && <SpotifyWindow onClose={() => setShowSpotify(false)} />}
      {showPdf && <PdfWindow filePath="/backend_dev.pdf" onClose={() => setShowPdf(false)} />}
      {showExperience && <ExperienceWindow onClose={() => setShowExperience(false)} />}
      {showPranavChat && <PranavChatWindow onClose={() => setShowPranavChat(false)} />}
    </>
  );
}
