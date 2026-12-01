import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  getThemeById,
  normalizeThemeId,
  THEME_STORAGE_KEY,
  type ThemeDefinition,
  type ThemeId,
} from '../data/themes';
import { useOptionalSound } from '../context/SoundContext';

export interface WipeState {
  readonly active: boolean;
  readonly targetTheme: ThemeDefinition | null;
  readonly durationMs: number;
  readonly wipeId: number;
}

export interface UseThemeTransitionResult {
  readonly isTransitioning: boolean;
  readonly lcdFlashTick: number;
  readonly focusLockTick: number;
  readonly wipeState: WipeState;
  readonly announcement: string;
  readonly switchTheme: (nextId: string) => void;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

const INITIAL_WIPE: WipeState = {
  active: false,
  targetTheme: null,
  durationMs: 900,
  wipeId: 0,
};

function applyThemeAttributes(theme: ThemeDefinition): void {
  document.documentElement.setAttribute('data-theme', theme.id);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // Storage access may be restricted in hardened browsing sessions
  }
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme.metaColor);
}

/**
 * Coordinates the 80ms LCD shutter flash, eye focus-box lock,
 * View Transitions API slanted clip-path wipe + sweeping film-leader ribbon,
 * and 900ms (600ms mobile) input lock.
 */
export function useThemeTransition(
  currentTheme: ThemeId,
  commitThemeState: (next: ThemeId) => void
): UseThemeTransitionResult {
  const sound = useOptionalSound();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lcdFlashTick, setLcdFlashTick] = useState(0);
  const [focusLockTick, setFocusLockTick] = useState(0);
  const [wipeState, setWipeState] = useState<WipeState>(INITIAL_WIPE);
  const [announcement, setAnnouncement] = useState('');

  const lockRef = useRef(false);
  const timeoutRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const finishWipe = useCallback((): void => {
    lockRef.current = false;
    setIsTransitioning(false);
    setWipeState(INITIAL_WIPE);
  }, []);

  const switchTheme = useCallback(
    (rawNextId: string): void => {
      const normalized = normalizeThemeId(rawNextId);
      if (!normalized || normalized === currentTheme) return;
      if (lockRef.current) return;

      const targetDef = getThemeById(normalized);
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isCompact = typeof window !== 'undefined' && window.innerWidth <= 768;
      const durationMs = isCompact ? 600 : 900;

      sound?.playShutterClick();
      setLcdFlashTick((c) => c + 1);
      setFocusLockTick((c) => c + 1);
      setAnnouncement(`Theme: ${targetDef.name}`);

      const doc = document as DocumentWithViewTransition;
      const canUseViewTransition = !reducedMotion && typeof doc.startViewTransition === 'function';

      if (!canUseViewTransition || !doc.startViewTransition) {
        applyThemeAttributes(targetDef);
        commitThemeState(targetDef.id);
        return;
      }

      lockRef.current = true;
      setIsTransitioning(true);
      document.documentElement.style.setProperty('--wipe-duration', `${durationMs}ms`);

      try {
        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            applyThemeAttributes(targetDef);
            commitThemeState(targetDef.id);
            setWipeState((prev) => ({
              active: true,
              targetTheme: targetDef,
              durationMs,
              wipeId: prev.wipeId + 1,
            }));
          });
        });

        const easing = 'cubic-bezier(0.7, 0, 0.2, 1)';
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  'polygon(-16% 0%, -10% 0%, -4% 100%, -16% 100%)',
                  'polygon(-16% 0%, 114% 0%, 120% 100%, -16% 100%)',
                ],
              },
              {
                duration: durationMs,
                easing,
                pseudoElement: '::view-transition-new(root)',
                fill: 'both',
              }
            );

            document.documentElement.animate(
              {
                translate: ['-10vw 0px', '114vw 0px'],
              },
              {
                duration: durationMs,
                easing,
                pseudoElement: '::view-transition-group(film-leader-ribbon)',
                fill: 'both',
              }
            );
          })
          .catch(() => {
            // View transition aborted (e.g. background tab); fallback timer finishes cleanly
          });

        timeoutRef.current = window.setTimeout(finishWipe, durationMs + 100);
        transition.finished
          .then(() => {
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
            finishWipe();
          })
          .catch(() => {
            finishWipe();
          });
      } catch {
        applyThemeAttributes(targetDef);
        commitThemeState(targetDef.id);
        finishWipe();
      }
    },
    [commitThemeState, currentTheme, finishWipe, sound]
  );

  return {
    isTransitioning,
    lcdFlashTick,
    focusLockTick,
    wipeState,
    announcement,
    switchTheme,
  };
}
