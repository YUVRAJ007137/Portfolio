import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { soundEngine } from '../audio/soundEngine';

const SFX_STORAGE_KEY = 'yc_sfx_enabled';
const BGM_STORAGE_KEY = 'yc_bgm_enabled';

function readStoredBool(key: string, fallback: boolean): boolean {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return raw === 'true';
  } catch {
    return fallback;
  }
}

function writeStoredBool(key: string, value: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export type BgmStatus = 'playing' | 'standby' | 'muted';

export interface SoundContextValue {
  readonly sfxEnabled: boolean;
  readonly bgmEnabled: boolean;
  readonly audioUnlocked: boolean;
  readonly bgmPlaying: boolean;
  readonly bgmStatus: BgmStatus;
  readonly toggleSfx: () => void;
  readonly toggleBgm: () => void;
  readonly playShutterClick: () => void;
  readonly playDialClick: () => void;
  readonly playButtonClick: () => void;
  readonly playAfLock: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

interface SoundProviderProps {
  readonly children: React.ReactNode;
}

export const SoundProvider: React.FC<SoundProviderProps> = ({ children }) => {
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => readStoredBool(SFX_STORAGE_KEY, true));
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => readStoredBool(BGM_STORAGE_KEY, true));
  const [audioUnlocked, setAudioUnlocked] = useState<boolean>(() => soundEngine.isAudioUnlocked());
  const [engineBgmPlaying, setEngineBgmPlaying] = useState<boolean>(() => soundEngine.isBgmPlaying());
  const unlockPendingRef = useRef(false);

  useEffect(() => {
    return soundEngine.subscribe(() => {
      setAudioUnlocked(soundEngine.isAudioUnlocked());
      setEngineBgmPlaying(soundEngine.isBgmPlaying());
    });
  }, []);

  useEffect(() => {
    soundEngine.setSfxEnabled(sfxEnabled);
    writeStoredBool(SFX_STORAGE_KEY, sfxEnabled);
  }, [sfxEnabled]);

  useEffect(() => {
    soundEngine.syncBgmPreference(bgmEnabled);
    writeStoredBool(BGM_STORAGE_KEY, bgmEnabled);
    if (audioUnlocked) {
      soundEngine.setBgmEnabled(bgmEnabled);
    } else if (!bgmEnabled) {
      soundEngine.stopBgm();
    }
  }, [audioUnlocked, bgmEnabled]);

  const bgmEnabledRef = useRef(bgmEnabled);
  bgmEnabledRef.current = bgmEnabled;

  // Attempt automatic BGM playback on mount + retry cleanly across user-activation gestures if cold-blocked
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const activationEvents = ['pointerdown', 'pointerup', 'click', 'touchend', 'keydown'] as const;

    const detachActivation = (): void => {
      for (const evt of activationEvents) {
        window.removeEventListener(evt, handleActivation, { capture: true });
      }
    };

    const tryStartAutoplay = (): void => {
      if (!bgmEnabledRef.current) return;
      if (soundEngine.isAudioUnlocked()) {
        detachActivation();
        return;
      }
      if (unlockPendingRef.current) return;

      unlockPendingRef.current = true;
      void soundEngine.unlock().then((unlocked) => {
        unlockPendingRef.current = false;
        if (unlocked) {
          setAudioUnlocked(true);
          detachActivation();
        }
      });
    };

    function handleActivation(e: Event): void {
      if (soundEngine.isAudioUnlocked()) {
        detachActivation();
        return;
      }
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target?.closest('[data-bgm-toggle]')) return;
      tryStartAutoplay();
    }

    const handleVisibility = (): void => {
      soundEngine.handleVisibilityChange(document.hidden);
    };

    for (const evt of activationEvents) {
      window.addEventListener(evt, handleActivation, { capture: true, passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibility);

    // Attempt immediate autoplay right after mount
    tryStartAutoplay();

    return () => {
      detachActivation();
      document.removeEventListener('visibilitychange', handleVisibility);
      soundEngine.dispose();
    };
  }, []);

  const ensureUnlocked = useCallback((): void => {
    if (!soundEngine.isAudioUnlocked()) {
      void soundEngine.unlock().then((unlocked) => {
        if (unlocked) setAudioUnlocked(true);
      });
    }
  }, []);

  const toggleSfx = useCallback((): void => {
    ensureUnlocked();
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxEnabled(next);
      if (next) soundEngine.playButtonClick();
      return next;
    });
  }, [ensureUnlocked]);

  const toggleBgm = useCallback((): void => {
    const isCurrentlyPlaying = soundEngine.isBgmPlaying();
    if (!isCurrentlyPlaying && !soundEngine.isAudioUnlocked()) {
      setBgmEnabled(true);
      soundEngine.setBgmEnabled(true);
      void soundEngine.unlock().then((unlocked) => {
        if (unlocked) setAudioUnlocked(true);
        soundEngine.playButtonClick();
      });
      return;
    }

    soundEngine.playButtonClick();
    setBgmEnabled((prev) => {
      const next = !prev;
      soundEngine.setBgmEnabled(next);
      return next;
    });
  }, []);

  const playShutterClick = useCallback((): void => {
    ensureUnlocked();
    soundEngine.playShutterClick();
  }, [ensureUnlocked]);

  const playDialClick = useCallback((): void => {
    ensureUnlocked();
    soundEngine.playDialClick();
  }, [ensureUnlocked]);

  const playButtonClick = useCallback((): void => {
    ensureUnlocked();
    soundEngine.playButtonClick();
  }, [ensureUnlocked]);

  const playAfLock = useCallback((): void => {
    ensureUnlocked();
    soundEngine.playAfLock();
  }, [ensureUnlocked]);

  const bgmPlaying = bgmEnabled && engineBgmPlaying;
  const bgmStatus: BgmStatus = !bgmEnabled ? 'muted' : bgmPlaying ? 'playing' : 'standby';

  const value = useMemo<SoundContextValue>(
    () => ({
      sfxEnabled,
      bgmEnabled,
      audioUnlocked,
      bgmPlaying,
      bgmStatus,
      toggleSfx,
      toggleBgm,
      playShutterClick,
      playDialClick,
      playButtonClick,
      playAfLock,
    }),
    [
      audioUnlocked,
      bgmEnabled,
      bgmPlaying,
      bgmStatus,
      playAfLock,
      playButtonClick,
      playDialClick,
      playShutterClick,
      sfxEnabled,
      toggleBgm,
      toggleSfx,
    ]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
};

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used inside a SoundProvider');
  }
  return ctx;
}

export function useOptionalSound(): SoundContextValue | null {
  return useContext(SoundContext);
}
