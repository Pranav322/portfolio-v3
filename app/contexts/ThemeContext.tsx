'use client';
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

/**
 * A theme is only an accent colour. Surfaces, text and icons stay on the graphite ramp
 * defined in tailwind.config.ts; the accent marks links, the selection and primary actions.
 * `accent` is an "r g b" triple so Tailwind can apply alpha: rgb(var(--accent-rgb) / 0.2).
 */
export interface Theme {
  id: string;
  name: string;
  description: string;
  accent: string;
}

const themes: Theme[] = [
  { id: 'amber', name: 'Amber', description: 'Reading-lamp amber', accent: '232 165 75' },
  { id: 'sage', name: 'Sage', description: 'Muted terminal green', accent: '156 179 138' },
  { id: 'clay', name: 'Clay', description: 'Warm terracotta', accent: '217 138 108' },
  { id: 'paper', name: 'Paper', description: 'No colour, just off-white', accent: '230 225 214' },
];

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeId: string) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);

  useEffect(() => {
    const saved = themes.find(t => t.id === localStorage.getItem('portfolio-theme'));
    if (saved) setCurrentTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-rgb', currentTheme.accent);
  }, [currentTheme]);

  const setTheme = useCallback((themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (!theme) return;
    setCurrentTheme(theme);
    localStorage.setItem('portfolio-theme', themeId);
  }, []);

  const contextValue = useMemo(
    () => ({ currentTheme, setTheme, themes }),
    [currentTheme, setTheme]
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
