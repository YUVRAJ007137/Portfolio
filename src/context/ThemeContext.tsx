import React, { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';
import {
  getThemeById,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  themes,
  type ThemeDefinition,
  type ThemeId,
  type ThemeTokens,
} from '../data/themes';
import { useThemeTokens } from '../hooks/useThemeTokens';
import { useThemeTransition, type WipeState } from '../hooks/useThemeTransition';

export interface ThemeContextValue {
  readonly theme: ThemeId;
  readonly themeDef: ThemeDefinition;
  readonly tokens: ThemeTokens;
  readonly themes: readonly ThemeDefinition[];
  readonly isTransitioning: boolean;
  readonly lcdFlashTick: number;
  readonly focusLockTick: number;
  readonly wipeState: WipeState;
  readonly announcement: string;
  readonly setTheme: (nextId: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  readonly children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(resolveInitialTheme);
  const tokens = useThemeTokens(theme);
  const transition = useThemeTransition(theme, setThemeState);

  useLayoutEffect(() => {
    const def = getThemeById(theme);
    document.documentElement.setAttribute('data-theme', def.id);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, def.id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', def.metaColor);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeDef: getThemeById(theme),
      tokens,
      themes,
      isTransitioning: transition.isTransitioning,
      lcdFlashTick: transition.lcdFlashTick,
      focusLockTick: transition.focusLockTick,
      wipeState: transition.wipeState,
      announcement: transition.announcement,
      setTheme: transition.switchTheme,
    }),
    [theme, tokens, transition]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {transition.announcement}
      </div>
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
