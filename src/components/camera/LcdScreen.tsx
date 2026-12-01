import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RoundedBox } from '@react-three/drei';
import { type ThreeEvent, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeDefinition } from '../../data/themes';
import { soundEngine } from '../../audio/soundEngine';
import { toCamX, toCamY } from './proceduralTextures';

export type VisualMode = 'cinema' | 'neural';

export interface LcdScreenProps {
  readonly themeDef: ThemeDefinition;
  readonly visualMode: VisualMode;
  readonly onChangeVisualMode: (mode: VisualMode) => void;
  readonly onNavigateAbout?: () => void;
  readonly lcdFlashTick: number;
  readonly focusLockTick: number;
  readonly reducedMotion?: boolean;
}

const LCD_RES_W = 1024;
const LCD_RES_H = 736;

// Screen position from spec: x 10-67% (w=1.482), y 34-92% (h=1.055)
const LCD_CENTER_X = toCamX(38.5);
const LCD_CENTER_Y = toCamY(63);
const BEZEL_W = 1.48;
const BEZEL_H = 1.055;
const SCREEN_W = 1.38;
const SCREEN_H = 0.96;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export const LcdScreen: React.FC<LcdScreenProps> = ({
  themeDef,
  visualMode,
  onChangeVisualMode,
  onNavigateAbout,
  lcdFlashTick,
  focusLockTick,
  reducedMotion = false,
}) => {
  const { invalidate } = useThree();
  const [recBlinkOn, setRecBlinkOn] = useState(true);
  const [flashing, setFlashing] = useState(false);
  const [focusLocked, setFocusLocked] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);
  const [switchHover, setSwitchHover] = useState(false);
  const [imagesReadyTick, setImagesReadyTick] = useState(0);

  const cinemaImgRef = useRef<HTMLImageElement | null>(null);
  const neuralImgRef = useRef<HTMLImageElement | null>(null);

  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = LCD_RES_W;
    c.height = LCD_RES_H;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  // Load existing Silhouette and Mesh portraits safely onto local offscreen images
  useEffect(() => {
    const loadImg = (src: string, targetRef: React.MutableRefObject<HTMLImageElement | null>): void => {
      const img = new Image();
      img.onload = () => {
        targetRef.current = img;
        setImagesReadyTick((n) => n + 1);
      };
      img.src = src;
    };
    loadImg('/desk_background.png', cinemaImgRef);
    loadImg('/hero-art.png', neuralImgRef);
  }, []);

  // Blink REC dot every 750ms unless reduced motion is set
  useEffect(() => {
    if (reducedMotion) {
      setRecBlinkOn(true);
      return undefined;
    }
    const id = window.setInterval(() => {
      setRecBlinkOn((v) => !v);
    }, 750);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // 80ms shutter flash on dial/theme change
  useEffect(() => {
    if (lcdFlashTick === 0 || reducedMotion) return undefined;
    setFlashing(true);
    const t = window.setTimeout(() => setFlashing(false), 80);
    return () => window.clearTimeout(t);
  }, [lcdFlashTick, reducedMotion]);

  // Eye focus-box lock on dial/AF-ON activation
  useEffect(() => {
    if (focusLockTick === 0 || reducedMotion) return undefined;
    setFocusLocked(true);
    const t = window.setTimeout(() => setFocusLocked(false), 950);
    return () => window.clearTimeout(t);
  }, [focusLockTick, reducedMotion]);

  const paintScreen = useCallback((): void => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Dark backing
    ctx.fillStyle = '#06070a';
    ctx.fillRect(0, 0, LCD_RES_W, LCD_RES_H);

    // 2. Portrait (cover crop focused upper-center on face/silhouette)
    const activeImg = visualMode === 'cinema' ? cinemaImgRef.current : neuralImgRef.current;
    if (activeImg && activeImg.naturalWidth > 0) {
      const imgRatio = activeImg.naturalWidth / activeImg.naturalHeight;
      const boxRatio = LCD_RES_W / LCD_RES_H;
      let drawW = LCD_RES_W;
      let drawH = LCD_RES_H;
      let dx = 0;
      let dy = 0;

      if (imgRatio > boxRatio) {
        drawW = LCD_RES_H * imgRatio;
        dx = (LCD_RES_W - drawW) / 2;
      } else {
        drawH = LCD_RES_W / imgRatio;
        dy = (LCD_RES_H - drawH) * 0.16;
      }
      ctx.drawImage(activeImg, dx, dy, drawW, drawH);
    }

    // 3. Accent-tinted studio vignette & dark bottom gradient scrim
    const rimGrad = ctx.createRadialGradient(
      LCD_RES_W * 0.56,
      LCD_RES_H * 0.36,
      40,
      LCD_RES_W * 0.5,
      LCD_RES_H * 0.45,
      LCD_RES_W * 0.65
    );
    rimGrad.addColorStop(0, `rgba(${themeDef.rgb.join(',')}, 0.14)`);
    rimGrad.addColorStop(1, 'rgba(6, 7, 10, 0.58)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(0, 0, LCD_RES_W, LCD_RES_H);

    const scrim = ctx.createLinearGradient(0, 0, 0, LCD_RES_H);
    scrim.addColorStop(0, 'rgba(5, 6, 9, 0.62)');
    scrim.addColorStop(0.28, 'rgba(5, 6, 9, 0.05)');
    scrim.addColorStop(0.68, 'rgba(5, 6, 9, 0.25)');
    scrim.addColorStop(1, 'rgba(5, 6, 9, 0.94)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, LCD_RES_W, LCD_RES_H);

    // 4. Top-Left Blinking Red REC Indicator
    const padX = 44;
    const topY = 44;
    ctx.save();
    ctx.globalAlpha = recBlinkOn ? 1 : 0.22;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(padX + 12, topY + 12, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('REC', padX + 34, topY + 13);

    // Subtle Center-Top Silhouette / Mesh Pill Right Inside LCD Bar (Interactive UV Click!)
    const pillX = LCD_RES_W / 2 - 120;
    const pillY = 30;
    const pillW = 240;
    const pillH = 44;
    ctx.fillStyle = switchHover ? 'rgba(255,255,255,0.16)' : 'rgba(8,10,14,0.78)';
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Active tab highlight inside pill
    const tabW = 114;
    const activeTabX = visualMode === 'cinema' ? pillX + 4 : pillX + pillW - tabW - 4;
    ctx.fillStyle = themeDef.tokens.accent;
    drawRoundedRect(ctx, activeTabX, pillY + 4, tabW, pillH - 8, 18);
    ctx.fill();

    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = visualMode === 'cinema' ? themeDef.accentOn : '#cbd5e1';
    ctx.fillText('Silhouette', pillX + 61, pillY + 23);
    ctx.fillStyle = visualMode === 'neural' ? themeDef.accentOn : '#cbd5e1';
    ctx.fillText('Mesh', pillX + pillW - 61, pillY + 23);

    // 5. Top-Right Battery Icon
    const batX = LCD_RES_W - 102;
    const batY = 38;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, batX, batY, 52, 28, 4);
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(batX + 54, batY + 8, 6, 12);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(batX + 6, batY + 6, 38, 16);

    // 6. Focus Lock Reticle Snapped to Subject Eye
    if (focusLocked) {
      const fx = LCD_RES_W * 0.56;
      const fy = LCD_RES_H * 0.42;
      const box = 76;
      ctx.save();
      ctx.strokeStyle = themeDef.tokens.accent2;
      ctx.lineWidth = 3.5;
      ctx.shadowColor = themeDef.tokens.accent;
      ctx.shadowBlur = 16;
      // Corner brackets
      const arm = 18;
      const l = fx - box / 2;
      const t = fy - box / 2;
      const r = fx + box / 2;
      const b = fy + box / 2;
      ctx.beginPath();
      ctx.moveTo(l, t + arm); ctx.lineTo(l, t); ctx.lineTo(l + arm, t);
      ctx.moveTo(r - arm, t); ctx.lineTo(r, t); ctx.lineTo(r, t + arm);
      ctx.moveTo(l, b - arm); ctx.lineTo(l, b); ctx.lineTo(l + arm, b);
      ctx.moveTo(r - arm, b); ctx.lineTo(r, b); ctx.lineTo(r, b - arm);
      ctx.stroke();
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillStyle = themeDef.tokens.accent2;
      ctx.textAlign = 'left';
      ctx.fillText('AF-EYE LOCKED', l, b + 20);
      ctx.restore();
    }

    // 7. Bottom Left Signature Overlay + Exposure Telemetry Row (1/250  F8  ISO 100)
    const botY = LCD_RES_H - 42;
    ctx.textAlign = 'left';
    ctx.font = 'italic 700 42px "Caveat", cursive';
    ctx.fillStyle = themeDef.tokens.accent2;
    ctx.fillText('Crafted for real-world impact', padX, botY - 88);

    ctx.font = '700 38px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Engineer & Filmmaker', padX, botY - 46);

    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
    ctx.fillText(themeDef.hudExposure, padX, botY);

    // 8. Bottom Right About Pill Button (UV click target: u > 0.72, v < 0.19)
    const btnX = LCD_RES_W - 210;
    const btnY = LCD_RES_H - 84;
    const btnW = 166;
    const btnH = 54;
    ctx.fillStyle = aboutHover ? themeDef.tokens.accent : 'rgba(255,255,255,0.16)';
    drawRoundedRect(ctx, btnX, btnY, btnW, btnH, 27);
    ctx.fill();
    ctx.strokeStyle = aboutHover ? themeDef.tokens.accent2 : 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '700 22px "Manrope", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = aboutHover ? themeDef.accentOn : '#ffffff';
    ctx.fillText('About  →', btnX + btnW / 2, btnY + btnH / 2 + 1);

    // 9. 80ms White Shutter Flash
    if (flashing) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.fillRect(0, 0, LCD_RES_W, LCD_RES_H);
    }

    texture.needsUpdate = true;
    invalidate();
  }, [
    aboutHover,
    canvas,
    flashing,
    focusLocked,
    invalidate,
    recBlinkOn,
    switchHover,
    texture,
    themeDef,
    visualMode,
  ]);

  useEffect(() => {
    paintScreen();
  }, [paintScreen, imagesReadyTick]);

  useEffect(() => {
    document.body.style.cursor = aboutHover || switchHover ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [aboutHover, switchHover]);

  const handleScreenMove = (e: ThreeEvent<PointerEvent>): void => {
    const uv = e.uv;
    if (!uv) return;
    const overAbout = uv.x > 0.75 && uv.y < 0.16;
    const overSwitch = uv.x > 0.36 && uv.x < 0.64 && uv.y > 0.87;
    setAboutHover(overAbout);
    setSwitchHover(overSwitch);
  };

  const handleScreenClick = (e: ThreeEvent<MouseEvent>): void => {
    e.stopPropagation();
    const uv = e.uv;
    if (!uv) return;
    if (uv.x > 0.75 && uv.y < 0.16 && onNavigateAbout) {
      soundEngine.playButtonClick();
      onNavigateAbout();
      return;
    }
    if (uv.x > 0.36 && uv.x < 0.64 && uv.y > 0.87) {
      soundEngine.playButtonClick();
      onChangeVisualMode(uv.x < 0.5 ? 'cinema' : 'neural');
    }
  };

  return (
    <group name="camera-rear-lcd" position={[LCD_CENTER_X, LCD_CENTER_Y, 0.342]}>
      {/* Matte Black Rounded LCD Bezel Frame (x 10-67, y 34-92) */}
      <RoundedBox args={[BEZEL_W, BEZEL_H, 0.03]} radius={0.045} smoothness={4}>
        <meshStandardMaterial color="#0b0c10" metalness={0.35} roughness={0.38} />
      </RoundedBox>

      {/* Recessed Portrait + Monospace HUD CanvasTexture */}
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Cover Glass Plane with Physical Clearcoat Reflection */}
      <mesh
        position={[0, 0, 0.023]}
        onPointerMove={handleScreenMove}
        onPointerOut={() => {
          setAboutHover(false);
          setSwitchHover(false);
        }}
        onClick={handleScreenClick}
      >
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.08}
          roughness={0.06}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.22}
        />
      </mesh>
    </group>
  );
};
