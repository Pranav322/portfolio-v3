import { useState } from 'react';
import { IconBrowser, IconArrowLeft, IconArrowRight, IconRefresh } from '@tabler/icons-react';
import { WindowFrame } from '../ui/os';

interface BrowserWindowProps {
  onClose: () => void;
  initialUrl?: string;
}

/**
 * Turn what was typed into an http(s) URL, or null if it isn't one.
 * Never let an invalid string reach history: `new URL` would throw during render.
 */
const normalise = (value: string): string | null => {
  const v = value.trim();
  if (!v || /\s/.test(v)) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(v) ? v : `https://${v}`);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return null;
    return url.href;
  } catch {
    return null;
  }
};

const hostOf = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

const NavButton = ({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className="flex h-7 w-7 items-center justify-center rounded-md text-ink-2 hover:bg-os-raised hover:text-ink-1 disabled:text-ink-3 disabled:opacity-50 disabled:hover:bg-transparent transition-colors duration-150"
  >
    {children}
  </button>
);

export function BrowserWindow({
  onClose,
  initialUrl = 'https://iframee.vercel.app',
}: BrowserWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [history, setHistory] = useState<string[]>([initialUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [draft, setDraft] = useState(initialUrl);
  const [reloadKey, setReloadKey] = useState(0);
  const [invalid, setInvalid] = useState(false);
  const url = history[historyIndex];

  const navigate = (target: string) => {
    const next = normalise(target);
    if (!next) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setHistory(prev => [...prev.slice(0, historyIndex + 1), next]);
    setHistoryIndex(i => i + 1);
    setDraft(next);
  };

  const go = (delta: number) => {
    const i = historyIndex + delta;
    if (i < 0 || i >= history.length) return;
    setHistoryIndex(i);
    setDraft(history[i]);
  };

  return (
    <WindowFrame
      title="Browser"
      path={hostOf(url)}
      icon={IconBrowser}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={1000}
      initialHeight={700}
      scroll={false}
    >
      <form
        className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2"
        onSubmit={e => {
          e.preventDefault();
          navigate(draft);
        }}
      >
        <NavButton label="Back" onClick={() => go(-1)} disabled={historyIndex === 0}>
          <IconArrowLeft size={16} stroke={1.5} />
        </NavButton>
        <NavButton
          label="Forward"
          onClick={() => go(1)}
          disabled={historyIndex === history.length - 1}
        >
          <IconArrowRight size={16} stroke={1.5} />
        </NavButton>
        <NavButton label="Reload" onClick={() => setReloadKey(k => k + 1)}>
          <IconRefresh size={16} stroke={1.5} />
        </NavButton>
        <input
          type="text"
          value={draft}
          onChange={e => {
            setDraft(e.target.value);
            setInvalid(false);
          }}
          onFocus={e => e.target.select()}
          aria-label="Address"
          aria-invalid={invalid}
          title={invalid ? 'Enter a web address, like example.com' : undefined}
          spellCheck={false}
          className="ml-1 h-8 flex-1 rounded-lg border border-line bg-os-sunk px-3 font-mono text-xs text-ink-1 placeholder:text-ink-3 focus:outline-none focus:ring-1 focus:ring-accent aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-[#e5484d]"
        />
      </form>
      <iframe
        key={`${url}#${reloadKey}`}
        src={url}
        title="Browser"
        className="min-h-0 w-full flex-1 border-none bg-white"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
      />
    </WindowFrame>
  );
}
