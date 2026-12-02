const BASE_URL = import.meta.env.BASE_URL || '/';

const localAudioModules = import.meta.glob<string>('./*.{mp3,wav,ogg,m4a}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolveAudioSrc(stem: string, fallbackFile: string): string {
  const target = stem.toLowerCase();
  for (const [path, url] of Object.entries(localAudioModules)) {
    const file = path.split('/').pop()?.toLowerCase() ?? '';
    const base = file.replace(/\.[^.]+$/, '');
    if (base === target && url) return url;
  }
  return `${BASE_URL}${fallbackFile}`;
}

const BGM_SRC = resolveAudioSrc('bgm', 'bgm.mp3');
const CAMERA_CLICK_SRC = resolveAudioSrc('camera_click', 'camera_click.mp3');

const BGM_TARGET_VOLUME = 0.34;
const SHUTTER_CLICK_VOLUME = 0.8;
const TACTILE_CLICK_VOLUME = 0.45;
const CLICK_POOL_SIZE = 4;

/**
 * Audio playback manager backed by user-supplied `public/bgm.mp3`
 * and `public/camera_click.mp3` assets.
 */
class PortfolioSoundEngine {
  private bgmAudio: HTMLAudioElement | null = null;
  private clickPool: HTMLAudioElement[] = [];
  private clickPoolIndex = 0;

  private sfxEnabled = true;
  private bgmEnabled = true;
  private bgmPlaying = false;
  private audioUnlocked = false;
  private startPromise: Promise<boolean> | null = null;
  private fadeRafId: number | null = null;
  private onStateChange: (() => void) | null = null;

  public subscribe(listener: () => void): () => void {
    this.onStateChange = listener;
    return () => {
      if (this.onStateChange === listener) this.onStateChange = null;
    };
  }

  private notify(): void {
    this.onStateChange?.();
  }

  public isAudioUnlocked(): boolean {
    return this.audioUnlocked;
  }

  public isBgmPlaying(): boolean {
    return this.bgmEnabled && this.bgmPlaying;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  private ensureBgmAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (this.bgmAudio) return this.bgmAudio;

    const audio = new Audio(BGM_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    audio.addEventListener('error', () => {
      this.bgmPlaying = false;
      this.cancelFade();
      this.notify();
    });

    audio.addEventListener('playing', () => {
      this.audioUnlocked = true;
      this.bgmPlaying = true;
      this.notify();
    });

    audio.addEventListener('pause', () => {
      if (!document.hidden) {
        this.bgmPlaying = false;
        this.notify();
      }
    });

    this.bgmAudio = audio;
    return audio;
  }

  private ensureClickPool(): HTMLAudioElement[] {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return [];
    if (this.clickPool.length > 0) return this.clickPool;

    for (let i = 0; i < CLICK_POOL_SIZE; i += 1) {
      const clip = new Audio(CAMERA_CLICK_SRC);
      clip.preload = 'auto';
      clip.volume = SHUTTER_CLICK_VOLUME;
      this.clickPool.push(clip);
    }
    return this.clickPool;
  }

  private cancelFade(): void {
    if (this.fadeRafId !== null) {
      window.cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
  }

  private fadeBgmTo(targetVolume: number, durationMs: number, onComplete?: () => void): void {
    const audio = this.bgmAudio;
    if (!audio) {
      onComplete?.();
      return;
    }

    this.cancelFade();
    const startVolume = audio.volume;
    const startTime = performance.now();

    const step = (now: number): void => {
      const progress = durationMs <= 0 ? 1 : Math.min(1, (now - startTime) / durationMs);
      audio.volume = Math.max(0, Math.min(1, startVolume + (targetVolume - startVolume) * progress));

      if (progress < 1) {
        this.fadeRafId = window.requestAnimationFrame(step);
      } else {
        this.fadeRafId = null;
        onComplete?.();
      }
    };

    this.fadeRafId = window.requestAnimationFrame(step);
  }

  public async unlock(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    this.ensureClickPool();
    if (this.bgmEnabled && !this.bgmPlaying) {
      return this.startBgm();
    }
    this.notify();
    return this.audioUnlocked;
  }

  private playCameraClip(volume: number): void {
    if (!this.sfxEnabled) return;
    const pool = this.ensureClickPool();
    if (pool.length === 0) return;

    const clip = pool[this.clickPoolIndex % pool.length];
    this.clickPoolIndex = (this.clickPoolIndex + 1) % pool.length;
    if (!clip) return;

    try {
      clip.pause();
      clip.currentTime = 0;
      clip.volume = volume;
      const playPromise = clip.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore playback blocks / missing file before user drops camera_click.mp3 into public/
        });
      }
    } catch {
      // Ignore sync media errors cleanly
    }
  }

  public playShutterClick(): void {
    this.playCameraClip(SHUTTER_CLICK_VOLUME);
  }

  public playDialClick(): void {
    this.playCameraClip(TACTILE_CLICK_VOLUME);
  }

  public playButtonClick(): void {
    this.playCameraClip(TACTILE_CLICK_VOLUME);
  }

  public playAfLock(): void {
    this.playCameraClip(TACTILE_CLICK_VOLUME);
  }

  public syncBgmPreference(enabled: boolean): void {
    this.bgmEnabled = enabled;
  }

  public setBgmEnabled(enabled: boolean): void {
    this.bgmEnabled = enabled;
    if (enabled) {
      void this.startBgm();
    } else {
      this.stopBgm();
    }
  }

  public async startBgm(): Promise<boolean> {
    const audio = this.ensureBgmAudio();
    if (!audio || !this.bgmEnabled) return false;
    if (this.bgmPlaying && !audio.paused) return true;
    if (this.startPromise) return this.startPromise;

    this.startPromise = (async (): Promise<boolean> => {
      try {
        audio.volume = Math.max(0.01, audio.volume);
        await audio.play();
        if (!this.bgmEnabled) {
          audio.pause();
          audio.volume = 0;
          this.bgmPlaying = false;
          this.notify();
          return false;
        }
        this.audioUnlocked = true;
        this.bgmPlaying = true;
        this.fadeBgmTo(BGM_TARGET_VOLUME, 900);
        this.notify();
        return true;
      } catch {
        this.bgmPlaying = false;
        this.notify();
        return false;
      } finally {
        this.startPromise = null;
      }
    })();

    return this.startPromise;
  }

  public stopBgm(): void {
    const audio = this.bgmAudio;
    this.bgmPlaying = false;
    this.notify();
    if (!audio) return;

    this.fadeBgmTo(0, 260, () => {
      audio.pause();
    });
  }

  public handleVisibilityChange(hidden: boolean): void {
    const audio = this.bgmAudio;
    if (!audio) return;

    if (hidden) {
      if (this.bgmPlaying) {
        this.fadeBgmTo(0, 150, () => {
          audio.pause();
        });
      }
    } else if (this.bgmEnabled && this.audioUnlocked) {
      void this.startBgm();
    }
  }

  public dispose(): void {
    this.cancelFade();
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.src = '';
      this.bgmAudio = null;
    }
    for (const clip of this.clickPool) {
      clip.pause();
      clip.src = '';
    }
    this.clickPool = [];
    this.bgmPlaying = false;
  }
}

export const soundEngine = new PortfolioSoundEngine();
