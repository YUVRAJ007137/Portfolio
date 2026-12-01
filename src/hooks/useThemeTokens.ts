import { useEffect, useState } from 'react';
import { getThemeById, type ThemeId, type ThemeTokens } from '../data/themes';

const readCssVar = (styles: CSSStyleDeclaration, name: string, fallback: string): string => {
  const raw = styles.getPropertyValue(name).trim();
  return raw || fallback;
};

/**
 * Reads live CSS theme custom properties from :root / [data-theme],
 * falling back cleanly to the typed theme preset definition.
 */
export function useThemeTokens(themeId: ThemeId): ThemeTokens {
  const [tokens, setTokens] = useState<ThemeTokens>(() => getThemeById(themeId).tokens);

  useEffect(() => {
    const preset = getThemeById(themeId).tokens;
    const syncTokens = (): void => {
      if (typeof window === 'undefined') {
        setTokens(preset);
        return;
      }
      const styles = window.getComputedStyle(document.documentElement);
      setTokens({
        bg: readCssVar(styles, '--bg', preset.bg),
        surface: readCssVar(styles, '--surface', preset.surface),
        text: readCssVar(styles, '--text', preset.text),
        muted: readCssVar(styles, '--muted', readCssVar(styles, '--text-secondary', preset.muted)),
        accent: readCssVar(styles, '--accent', preset.accent),
        accent2: readCssVar(styles, '--accent-2', readCssVar(styles, '--accent-bright', preset.accent2)),
      });
    };

    const rafId = window.requestAnimationFrame(syncTokens);
    return () => window.cancelAnimationFrame(rafId);
  }, [themeId]);

  return tokens;
}
