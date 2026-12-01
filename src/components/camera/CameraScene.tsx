import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';
import { type ThemeDefinition, type ThemeId, type ThemeTokens } from '../../data/themes';
import { CameraBody } from './CameraBody';
import { Grip } from './Grip';
import { Controls } from './Controls';
import { ModeDial } from './ModeDial';
import { LcdScreen, type VisualMode } from './LcdScreen';
import { CameraFallback } from './CameraFallback';
import { soundEngine } from '../../audio/soundEngine';
import { colorDistanceSq } from './proceduralTextures';
import './CameraScene.css';

export interface CameraSceneProps {
  readonly onNavigateAbout?: () => void;
  readonly onNavigateProjects?: () => void;
  readonly onOpenPalette?: () => void;
}

interface CameraRigProps {
  readonly theme: ThemeId;
  readonly themeDef: ThemeDefinition;
  readonly tokens: ThemeTokens;
  readonly isTransitioning: boolean;
  readonly lcdFlashTick: number;
  readonly focusLockTick: number;
  readonly onSelectTheme: (nextId: ThemeId) => void;
  readonly onCycleTheme: () => void;
  readonly onResetTheme: () => void;
  readonly onNavigateAbout?: () => void;
  readonly onNavigateProjects?: () => void;
  readonly onOpenPalette?: () => void;
  readonly onTriggerAfLock: () => void;
  readonly compact: boolean;
  readonly scaleFactor: number;
  readonly reducedMotion: boolean;
  readonly paused: boolean;
  readonly pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  readonly scrollingRef: React.MutableRefObject<boolean>;
  readonly dialHoverRef: React.MutableRefObject<boolean>;
  readonly visualMode: VisualMode;
  readonly onChangeVisualMode: (mode: VisualMode) => void;
}

const MAX_TILT_RAD = (8 * Math.PI) / 180; // ~8deg pointer follow cap

const CameraRig: React.FC<CameraRigProps> = ({
  theme,
  themeDef,
  tokens,
  isTransitioning,
  lcdFlashTick,
  focusLockTick,
  onSelectTheme,
  onCycleTheme,
  onResetTheme,
  onNavigateAbout,
  onNavigateProjects,
  onOpenPalette,
  onTriggerAfLock,
  compact,
  scaleFactor,
  reducedMotion,
  paused,
  pointerRef,
  scrollingRef,
  dialHoverRef,
  visualMode,
  onChangeVisualMode,
}) => {
  const { invalidate } = useThree();
  const rigGroupRef = useRef<THREE.Group>(null);
  const rimBackLightRef = useRef<THREE.PointLight>(null);
  const rimEdgeLightRef = useRef<THREE.PointLight>(null);

  const targetAccent = useMemo(() => new THREE.Color(tokens.accent), [tokens.accent]);
  const targetAccent2 = useMemo(() => new THREE.Color(tokens.accent2), [tokens.accent2]);

  const currentYawRef = useRef(0.14);
  const currentPitchRef = useRef(0.06);

  useEffect(() => {
    invalidate();
  }, [compact, scaleFactor, tokens.accent, invalidate]);

  useFrame((state, delta) => {
    let active = false;
    const dt = Math.min(0.05, delta);
    const step = reducedMotion ? 1 : Math.min(1, dt * 6);

    // Lerp rear backlight + rim light cleanly toward active theme accent
    targetAccent.set(tokens.accent);
    targetAccent2.set(tokens.accent2);

    if (rimBackLightRef.current && colorDistanceSq(rimBackLightRef.current.color, targetAccent) > 0.0001) {
      rimBackLightRef.current.color.lerp(targetAccent, step);
      active = true;
    }
    if (rimEdgeLightRef.current && colorDistanceSq(rimEdgeLightRef.current.color, targetAccent2) > 0.0001) {
      rimEdgeLightRef.current.color.lerp(targetAccent2, step);
      active = true;
    }

    if (rigGroupRef.current) {
      // Subtle rear-facing 3/4 stance matching the reference photo
      const baseYaw = 0.14;
      const basePitch = 0.06;
      const tiltScale = reducedMotion || scrollingRef.current ? 0 : compact ? 0.45 : 1;

      const targetYaw = baseYaw + pointerRef.current.x * MAX_TILT_RAD * tiltScale;
      const targetPitch = basePitch - pointerRef.current.y * MAX_TILT_RAD * tiltScale;

      const damping = 1 - Math.exp(-dt * 8);
      currentYawRef.current = THREE.MathUtils.lerp(currentYawRef.current, targetYaw, damping);
      currentPitchRef.current = THREE.MathUtils.lerp(currentPitchRef.current, targetPitch, damping);

      rigGroupRef.current.rotation.y = currentYawRef.current;
      rigGroupRef.current.rotation.x = currentPitchRef.current;

      if (
        Math.abs(targetYaw - currentYawRef.current) > 0.0005 ||
        Math.abs(targetPitch - currentPitchRef.current) > 0.0005
      ) {
        active = true;
      }

      // Gentle idle float when hero is visible and reduced motion is off
      if (!reducedMotion && !paused) {
        rigGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * (compact ? 0.015 : 0.03);
        active = true;
      } else {
        rigGroupRef.current.position.y = 0;
      }
    }

    if (active) invalidate();
  });

  return (
    <>
      <ambientLight intensity={0.46} />
      <directionalLight position={[2.8, 4.2, 4.5]} intensity={1.18} castShadow />
      <directionalLight position={[-3.2, 2.2, 3.2]} intensity={0.48} color="#cbd5e1" />

      {/* Studio backlight rim aura around the entire camera silhouette */}
      <pointLight
        ref={rimBackLightRef}
        position={[0.2, 0.8, -2.2]}
        intensity={9.5}
        distance={9}
        color={tokens.accent}
      />
      <pointLight
        ref={rimEdgeLightRef}
        position={[-1.9, 1.35, -0.8]}
        intensity={4.5}
        distance={7}
        color={tokens.accent2}
      />

      {/* Code-only procedural studio reflections (no external HDR downloads) */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[0, 4.2, 2.4]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color={tokens.accent2}
          position={[0, 1.5, -3.5]}
          rotation={[0, 0, 0]}
          scale={[5.5, 3.2, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.1}
          color="#94a3b8"
          position={[4, 1.8, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={2.4}
        />
      </Environment>

      <group ref={rigGroupRef} scale={scaleFactor} position={[0, 0.02, 0]}>
        <CameraBody tokens={tokens} compact={compact} reducedMotion={reducedMotion} />
        <Grip compact={compact} />
        <ModeDial
          value={theme}
          onChange={onSelectTheme}
          disabled={isTransitioning}
          compact={compact}
          dialHoverRef={dialHoverRef}
        />
        <Controls
          themeDef={themeDef}
          visualMode={visualMode}
          onChangeVisualMode={onChangeVisualMode}
          onCycleTheme={onCycleTheme}
          onResetTheme={onResetTheme}
          onOpenPalette={onOpenPalette ?? (() => {})}
          onTriggerAfLock={onTriggerAfLock}
          onNavigateProjects={onNavigateProjects ?? (() => {})}
          dialHoverRef={dialHoverRef}
          isTransitioning={isTransitioning}
          compact={compact}
        />
        <LcdScreen
          themeDef={themeDef}
          visualMode={visualMode}
          onChangeVisualMode={onChangeVisualMode}
          onNavigateAbout={onNavigateAbout}
          lcdFlashTick={lcdFlashTick}
          focusLockTick={focusLockTick}
          reducedMotion={reducedMotion}
        />
      </group>

      <ContactShadows
        position={[0, Number((-0.07 - scaleFactor * 1.02).toFixed(3)), 0]}
        opacity={0.34}
        scale={Math.max(3.6, scaleFactor * 4.7)}
        blur={2.8}
        far={Math.max(2.4, scaleFactor * 2.9)}
        color={tokens.accent}
        frames={1}
      />
    </>
  );
};

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const DESKTOP_SCALE = 1.14;
const COMPACT_SCALE = 1.02;

const CameraScene: React.FC<CameraSceneProps> = ({
  onNavigateAbout,
  onNavigateProjects,
  onOpenPalette,
}) => {
  const { theme, themeDef, tokens, themes, isTransitioning, lcdFlashTick, focusLockTick, setTheme } =
    useTheme();

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollingRef = useRef(false);
  const scrollTimerRef = useRef<number>(0);
  const dialHoverRef = useRef(false);
  const wheelCooldownRef = useRef(0);

  const [webglReady] = useState<boolean>(detectWebGLSupport);
  const [inView, setInView] = useState(true);
  const [visualMode, setVisualMode] = useState<VisualMode>('cinema');
  const [manualAfTick, setManualAfTick] = useState(0);
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 980 : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const scaleFactor = compact ? COMPACT_SCALE : DESKTOP_SCALE;

  useEffect(() => {
    const onResize = (): void => setCompact(window.innerWidth <= 980);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent): void => setReducedMotion(e.matches);

    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMotionChange);
    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Pause idle rendering completely when hero scrolls off-screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: '90px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gate idle pointer tilt during scroll to avoid raster jitter
  useEffect(() => {
    const onScroll = (): void => {
      scrollingRef.current = true;
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollingRef.current = false;
      }, 150);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Mouse wheel rotation ONLY when pointer hovers directly over the rear control wheel
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const handleWheel = (e: WheelEvent): void => {
      if (!dialHoverRef.current || isTransitioning) return;
      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - wheelCooldownRef.current < 160) return;
      if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return;
      wheelCooldownRef.current = now;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const dir = delta > 0 ? 1 : -1;
      const currentIdx = themes.findIndex((t) => t.id === theme);
      const nextTheme = themes[(currentIdx + dir + themes.length) % themes.length];
      if (nextTheme) setTheme(nextTheme.id);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [isTransitioning, setTheme, theme, themes]);

  const handleCycleTheme = (): void => {
    const idx = themes.findIndex((t) => t.id === theme);
    const next = themes[(idx + 1) % themes.length];
    if (next) setTheme(next.id);
  };

  const handleResetTheme = (): void => {
    const sysPrefersLight =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;
    const target = sysPrefersLight ? 'alabaster' : 'copper';
    if (target !== theme) {
      setTheme(target);
    } else {
      soundEngine.playButtonClick();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (scrollingRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handlePointerLeave = (): void => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <div
      ref={stageRef}
      className="camera-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--stage-accent': tokens.accent,
          '--stage-accent-2': tokens.accent2,
        } as React.CSSProperties
      }
    >
      {/* Studio Accent Backlight Glow Behind Rear Camera (Matches Reference Violet Glow) */}
      <div className="camera-stage__backlight" aria-hidden="true" />

      {webglReady ? (
        <div className="camera-stage__canvas-wrap" aria-hidden="true">
          <Canvas
            dpr={[1, 1.75]}
            frameloop="demand"
            shadows
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            camera={{ position: [0.02, 0.14, compact ? 5.15 : 4.75], fov: compact ? 35 : 33 }}
          >
            <CameraRig
              theme={theme}
              themeDef={themeDef}
              tokens={tokens}
              isTransitioning={isTransitioning}
              lcdFlashTick={lcdFlashTick}
              focusLockTick={focusLockTick + manualAfTick}
              onSelectTheme={setTheme}
              onCycleTheme={handleCycleTheme}
              onResetTheme={handleResetTheme}
              onNavigateAbout={onNavigateAbout}
              onNavigateProjects={onNavigateProjects}
              onOpenPalette={onOpenPalette}
              onTriggerAfLock={() => setManualAfTick((n) => n + 1)}
              compact={compact}
              scaleFactor={scaleFactor}
              reducedMotion={reducedMotion}
              paused={!inView}
              pointerRef={pointerRef}
              scrollingRef={scrollingRef}
              dialHoverRef={dialHoverRef}
              visualMode={visualMode}
              onChangeVisualMode={setVisualMode}
            />
          </Canvas>
        </div>
      ) : (
        <CameraFallback
          theme={theme}
          onSelectTheme={setTheme}
          isTransitioning={isTransitioning}
        />
      )}

      {/* Subtle Bottom Hardware Chrome: Active Wheel Status + Quick Mode Jump (>= 44px touch targets) */}
      {webglReady && (
        <div className="camera-stage__bar">
          <div className="camera-stage__dial-hint">
            <span
              className="camera-stage__dot"
              style={{ backgroundColor: themeDef.tokens.accent }}
              aria-hidden="true"
            />
            <strong>
              {themeDef.shortCode} · {themeDef.name}
            </strong>
            <small>Wheel / Fn</small>
          </div>

          <div className="camera-stage__quick-modes" role="group" aria-label="Quick wheel detents">
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                disabled={isTransitioning}
                className={`camera-stage__mode-chip ${t.id === theme ? 'is-active' : ''}`}
                style={{ '--chip-accent': t.tokens.accent } as React.CSSProperties}
                aria-label={`Select ${t.name}`}
                aria-pressed={t.id === theme}
                title={t.name}
                onClick={() => {
                  if (t.id === theme) {
                    soundEngine.playButtonClick();
                  } else {
                    setTheme(t.id);
                  }
                }}
              >
                {t.shortCode}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraScene;
