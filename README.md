# Yuvraj Chaudhari — Portfolio

Full-stack & AI engineering portfolio built with **React 18**, **Vite 5**, **Three.js / `@react-three/fiber`**, **`@react-three/drei`**, **Framer Motion**, and **Lenis**.

## Rear-View 3D Camera Hero & Theme System

### Components
- `src/components/camera/CameraScene.tsx`: Lazy-loaded `<Canvas>` (`dpr={[1, 1.75]}`, `frameloop="demand"`, `IntersectionObserver` pause, procedural `<Environment>` + `<Lightformer>` lighting, accent rim backlight, and WebGL-unsupported SVG/2D fallback).
- `src/components/camera/CameraBody.tsx`: Dark magnesium-alloy rear shell, EVF hump with rubber eyecup & hot-shoe, left hinge ears, and subtle forward lens hood.
- `src/components/camera/Grip.tsx`: Raised right ergonomic grip textured with procedural leatherette `DataTexture` pebble bump grain.
- `src/components/camera/LcdScreen.tsx`: Rounded bezel, `1024×736` live `CanvasTexture` HUD + portraits (`/desk_background.png` & `/hero-art.png`), clearcoat glass cover (`MeshPhysicalMaterial`), `80ms` shutter flash, and eye focus-box lock.
- `src/components/camera/Controls.tsx`: Beveled tactile `MENU`, view-mode `SIL | MSH` toggle, `AF-ON`, `Fn` (wheel center cycles themes; `Shift+Click` opens `⌘K`), playback (`▶`), and reset (`↺`) buttons.
- `src/components/camera/ModeDial.tsx`: Rear knurled control wheel (`D`, `E`, `J`, `M`, `C`, `U`) with spring overshoot physics + mirrored decorative top-right knurled dial.

### 1. Mode Dial Detent Angles & Presets
Edit `themes` in [src/data/themes.ts](src/data/themes.ts):
- Each theme specifies `detentDeg` (`0°`, `60°`, `120°`, `180°`, `240°`, `300°`), a 1-letter top dial code (`D`, `E`, `J`, `M`, `C`, `U`), and bottom-row LCD exposure metadata (`hudExposure`, e.g. `1/250  F8  ISO 100`).
- `ModeDial.tsx` derives step spacing dynamically via `(Math.PI * 2) / themes.length`.

### 2. Theme Colors & No-Flash Persistence
1. Update hex tokens (`bg`, `surface`, `text`, `muted`, `accent`, `accent2`) inside [src/data/themes.ts](src/data/themes.ts).
2. Mirror matching `[data-theme="..."]` CSS custom properties in [src/index.css](src/index.css).
3. Update the pre-paint inline `COLORS` / `ALIAS` map in [index.html](index.html) (`yc_theme_v2` storage key + `prefers-color-scheme` first-visit default).

### 3. Film-Leader Wipe Transition Duration
- **CSS duration & slant angle:** Adjust `--wipe-duration` (`900ms` desktop, `600ms` at `max-width: 768px`) in [src/index.css](src/index.css) and `.theme-wipe` (`rotate: -3.5deg`) in [src/components/ThemeWipe.css](src/components/ThemeWipe.css).
- **JS transition timing & input lock:** Adjust `durationMs` and WAAPI `clipPath` / `translate` keyframes in [src/hooks/useThemeTransition.ts](src/hooks/useThemeTransition.ts).
