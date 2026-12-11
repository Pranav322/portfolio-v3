import React from 'react';
import { IconTerminal2, IconDeviceDesktop } from '@tabler/icons-react';

interface ToggleButtonProps {
  isCLI: boolean;
  onToggle: () => void;
}

export function ToggleButton({ isCLI, onToggle }: ToggleButtonProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 h-11 w-11 rounded-xl border border-white/10 bg-black/35 backdrop-blur-xl text-ink-1 hover:text-accent hover:bg-black/50 active:scale-[0.97] transition-[color,background-color,transform] duration-150 z-50 flex items-center justify-center"
      aria-label={isCLI ? 'Switch to GUI mode' : 'Switch to CLI mode'}
      title={isCLI ? 'Switch to GUI mode' : 'Switch to CLI mode'}
    >
      {isCLI ? (
        <IconDeviceDesktop size={18} stroke={1.5} />
      ) : (
        <IconTerminal2 size={18} stroke={1.5} />
      )}
    </button>
  );
}
