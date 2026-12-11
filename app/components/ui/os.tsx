/**
 * Shared window chrome and primitives.
 *
 * Direction: a late-night terminal next to a paperback. Graphite surfaces, three ink
 * levels, one accent (set in Settings → Theme). Colour lives in the content (album art,
 * screenshots, book covers), never in the chrome. Signature: a mono path in each title bar.
 */
import React from 'react';
import { IconSquare, IconCopy, IconX } from '@tabler/icons-react';
import { WindowWrapper, useWindowDrag } from './WindowWrapper';

type IconType = React.ComponentType<{ size?: number; stroke?: number; className?: string }>;

interface WindowFrameProps {
  title: string;
  /** Shown in mono after the title, e.g. "~/pranav/projects" */
  path?: string;
  icon: IconType;
  onClose: () => void;
  isMaximized: boolean;
  onToggleMaximize: () => void;
  initialWidth?: number;
  initialHeight?: number;
  /** Extra controls placed left of the window buttons, e.g. "Clear chat" */
  actions?: React.ReactNode;
  /** Set false when the body manages its own scrolling (sidebars, chat, iframes) */
  scroll?: boolean;
  children: React.ReactNode;
}

export function WindowFrame({
  title,
  path,
  icon: Icon,
  onClose,
  isMaximized,
  onToggleMaximize,
  initialWidth = 860,
  initialHeight = 600,
  actions,
  scroll = true,
  children,
}: WindowFrameProps) {
  return (
    <WindowWrapper
      isMaximized={isMaximized}
      onClose={onClose}
      initialWidth={initialWidth}
      initialHeight={initialHeight}
    >
      <Chrome
        title={title}
        path={path}
        icon={Icon}
        isMaximized={isMaximized}
        onClose={onClose}
        onToggleMaximize={onToggleMaximize}
        actions={actions}
        scroll={scroll}
      >
        {children}
      </Chrome>
    </WindowWrapper>
  );
}

/** Inside WindowWrapper so it can read the drag context. */
function Chrome({
  title,
  path,
  icon: Icon,
  onClose,
  isMaximized,
  onToggleMaximize,
  actions,
  scroll,
  children,
}: Omit<WindowFrameProps, 'initialWidth' | 'initialHeight'>) {
  const startDrag = useWindowDrag();
  return (
    <div className="h-full flex flex-col text-ink-1">
      <header
        onPointerDown={startDrag}
        className="h-10 shrink-0 flex items-center gap-2 pl-4 pr-2 bg-os-sunk/60 border-b border-line cursor-move select-none"
        onDoubleClick={onToggleMaximize}
      >
        <Icon size={16} stroke={1.5} className="text-accent shrink-0" />
        <span className="text-[13px] font-medium text-ink-1 truncate">{title}</span>
        {path && (
          <span className="hidden sm:inline font-mono text-xs text-ink-3 truncate">{path}</span>
        )}
        <div className="ml-auto flex items-center gap-1">
          {actions}
          <TitleButton
            label={isMaximized ? 'Restore' : 'Maximize'}
            onClick={onToggleMaximize}
            className="hidden md:flex"
          >
            {isMaximized ? (
              <IconCopy size={14} stroke={1.5} />
            ) : (
              <IconSquare size={14} stroke={1.5} />
            )}
          </TitleButton>
          <TitleButton label="Close" onClick={onClose}>
            <IconX size={16} stroke={1.5} />
          </TitleButton>
        </div>
      </header>
      <div
        className={`flex-1 min-h-0 ${scroll ? 'overflow-y-auto custom-scrollbar mobile-hide-scrollbar' : 'flex flex-col'}`}
      >
        {children}
      </div>
    </div>
  );
}

export function TitleButton({
  label,
  onClick,
  className = '',
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      onPointerDown={e => e.stopPropagation()}
      className={`h-7 w-7 flex items-center justify-center rounded-md text-ink-3 hover:text-ink-1 hover:bg-os-raised transition-colors duration-150 ${className}`}
    >
      {children}
    </button>
  );
}

/** A titled block inside a window. Space inside (12) is smaller than space between sections (40). */
export function Section({
  title,
  meta,
  children,
  className = '',
}: {
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <h2 className="text-sm font-medium text-ink-1">{title}</h2>
        {meta && <span className="font-mono text-xs text-ink-3">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

/** Quiet mono tag for tech and meta. Never coloured. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center h-6 px-2 rounded-md border border-line font-mono text-xs text-ink-2 whitespace-nowrap">
      {children}
    </span>
  );
}

/** Inline link with an accent underline on hover. */
export function TextLink({
  href,
  children,
  icon: Icon,
  newTab,
}: {
  href: string;
  children: React.ReactNode;
  icon?: IconType;
  /** Defaults to true for http(s) links; set it for same-site files like PDFs */
  newTab?: boolean;
}) {
  const external = newTab ?? /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onPointerDown={e => e.stopPropagation()}
      className="inline-flex items-center gap-1.5 text-[13px] text-accent/90 hover:text-accent underline-offset-4 hover:underline decoration-accent/40"
    >
      {Icon && <Icon size={16} stroke={1.5} />}
      {children}
    </a>
  );
}

/** Empty or offline state: one muted line, optional detail. */
export function EmptyState({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="py-6 text-center">
      <p className="text-[13px] text-ink-2">{title}</p>
      {detail && <p className="mt-1 text-xs text-ink-3">{detail}</p>}
    </div>
  );
}
