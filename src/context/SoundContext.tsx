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
    writeStoredBool(BGM_STORAGE_KEY, bgmEnabled);
    if (audioUnlocked) {
      soundEngine.setBgmEnabled(bgmEnabled);
    } else if (!bgmEnabled) {
      soundEngine.stopBgm();
    }
  }, [audioUnlocked, bgmEnabled]);

  // First-gesture audio unlock across the whole portfolio (skipping direct BGM toggle so standby->play works intuitively)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleFirstGesture = (e: Event): void => {
      if (unlockPendingRef.current || soundEngine.isAudioUnlocked()) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target?.closest('[data-bgm-toggle]')) return;

      unlockPendingRef.current = true;
      void soundEngine.unlock().then((unlocked) => {
        unlockPendingRef.current = false;
        if (unlocked) setAudioUnlocked(true);
      });
    };

    const handleVisibility = (): void => {
      soundEngine.handleVisibilityChange(document.hidden);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture, { capture: true });
      window.removeEventListener('keydown', handleFirstGesture, { capture: true });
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
    const wasUnlocked = soundEngine.isAudioUnlocked();
    if (!wasUnlocked) {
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
