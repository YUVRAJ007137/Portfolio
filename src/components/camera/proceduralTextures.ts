import * as THREE from 'three';
import type { ThemeDefinition } from '../../data/themes';

// Convert rear-face percentages (origin top-left) into 3D body local coordinates (2.60 x 1.82)
export const BODY_WIDTH = 2.6;
export const BODY_HEIGHT = 1.82;
export const BODY_DEPTH = 0.68;
export const REAR_Z = BODY_DEPTH / 2;

export function toCamX(pctX: number): number {
  return -BODY_WIDTH / 2 + (pctX / 100) * BODY_WIDTH;
}

export function toCamY(pctY: number): number {
  return BODY_HEIGHT / 2 - (pctY / 100) * BODY_HEIGHT;
}

export function colorDistanceSq(a: THREE.Color, b: THREE.Color): number {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return dr * dr + dg * dg + db * db;
}

/**
 * Generates a fine tileable grayscale leatherette pebble bump DataTexture in memory.
 */
export function createLeatheretteBumpTexture(size = 128): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  const cellCount = 16;
  const cellSize = size / cellCount;

  const hash = (gx: number, gy: number): number => {
    const n = Math.sin(gx * 127.1 + gy * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const cx = Math.floor(x / cellSize);
      const cy = Math.floor(y / cellSize);
      let minDistSq = 999;

      for (let oy = -1; oy <= 1; oy += 1) {
        for (let ox = -1; ox <= 1; ox += 1) {
          const nx = (cx + ox + cellCount) % cellCount;
          const ny = (cy + oy + cellCount) % cellCount;
          const px = (cx + ox + 0.25 + hash(nx, ny) * 0.5) * cellSize;
          const py = (cy + oy + 0.25 + hash(ny + 17, nx + 29) * 0.5) * cellSize;
          const dx = x - px;
          const dy = y - py;
          const dSq = dx * dx + dy * dy;
          if (dSq < minDistSq) minDistSq = dSq;
        }
      }

      const normDist = Math.min(1, Math.sqrt(minDistSq) / (cellSize * 0.65));
      const bump = Math.round((1 - normDist * normDist) * 220 + 18);
      const idx = (y * size + x) * 4;
      data[idx] = bump;
      data[idx + 1] = bump;
      data[idx + 2] = bump;
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 6);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Draws engraved rear control wheel face (D, E, J, M, C, U + colored dots at 60deg intervals).
 * Coordinates map directly onto an XY circle facing +Z so detent 0deg aligns at 12 o'clock.
 */
export function createRearWheelTexture(
  themes: readonly ThemeDefinition[],
  activeAccentHex: string
): THREE.CanvasTexture {
  const size = 512;
  const center = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Dark machined inner ring surface
    const grad = ctx.createRadialGradient(center * 0.88, center * 0.84, 70, center, center, center);
    grad.addColorStop(0, '#272b34');
    grad.addColorStop(0.65, '#15181e');
    grad.addColorStop(1, '#0b0c10');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(center, center, center, 0, Math.PI * 2);
    ctx.fill();

    // Fine circular lathe grooves
    for (let r = 112; r < center - 16; r += 5) {
      ctx.strokeStyle = r % 10 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(center, center, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Subtle rim bevel around inner Fn cutout
    ctx.strokeStyle = activeAccentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(center, center, 114, 0, Math.PI * 2);
    ctx.stroke();

    // Tick ring around outer dial ring
    for (let i = 0; i < 36; i += 1) {
      const a = (i * Math.PI * 2) / 36;
      const major = i % 6 === 0;
      const r0 = major ? center - 26 : center - 17;
      const r1 = center - 7;
      ctx.strokeStyle = major ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = major ? 2.5 : 1.3;
      ctx.beginPath();
      ctx.moveTo(center + Math.sin(a) * r0, center - Math.cos(a) * r0);
      ctx.lineTo(center + Math.sin(a) * r1, center - Math.cos(a) * r1);
      ctx.stroke();
    }

    // Engraved D / E / J / M / C / U letters + colored dots around the control wheel
    themes.forEach((item) => {
      const rad = (item.detentDeg * Math.PI) / 180;
      const sinR = Math.sin(rad);
      const cosR = Math.cos(rad);
      const letterR = 160;
      const dotR = 208;

      const lx = center + sinR * letterR;
      const ly = center - cosR * letterR;
      const dx = center + sinR * dotR;
      const dy = center - cosR * dotR;

      ctx.fillStyle = item.tokens.accent;
      ctx.beginPath();
      ctx.arc(dx, dy, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rad);
      ctx.font = '700 40px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(0,0,0,0.88)';
      ctx.fillText(item.shortCode, 0, 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(item.shortCode, 0, 0);
      ctx.restore();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates crisp embossed button cap CanvasTextures ("MENU", "AF-ON", "Fn", icons, etc.).
 */
export function createControlCapTexture(
  label: string,
  accentColor = '#ffffff',
  width = 192,
  height = 96
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#2a2e36');
    grad.addColorStop(1, '#121418');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, width - 8, height - 8);

    const fontScale = label.length >= 4 ? 0.25 : 0.38;
    ctx.font = `700 ${Math.round(height * fontScale)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fillText(label, width / 2, height / 2 + 2);
    ctx.fillStyle = accentColor;
    ctx.fillText(label, width / 2, height / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
