import React, { useEffect, useRef } from 'react';
import { themes } from '../data/themes';
import './InteractiveGrid.css';

const InteractiveGrid = ({ theme }) => {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const colorRef = useRef({ rgb: [16, 185, 129], isLight: false });

  useEffect(() => {
    const matched = themes.find((t) => t.id === theme) || themes[0];
    colorRef.current = {
      rgb: matched.rgb,
      isLight: matched.mode === 'light',
    };
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.55,
      y: height * 0.45,
      tx: width * 0.55,
      ty: height * 0.45,
      active: false,
    };

    let scrollOffset = window.scrollY;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // 3D drifting particles in volumetric space
    const particleCount = isSmallScreen ? 24 : 48;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1000,
      z: 180 + Math.random() * 1100,
      speed: 0.45 + (i % 5) * 0.16,
      size: 1.2 + (i % 3) * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const cols = isSmallScreen ? 15 : 24;
    const rows = isSmallScreen ? 10 : 14;

    const handleMouseMove = (e) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now) => {
      const t = (now - startTime) * 0.001;
      const { rgb, isLight } = colorRef.current;
      const [r, g, b] = rgb;

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      const normMouseX = pointer.x / Math.max(width, 1) - 0.5;
      const normMouseY = pointer.y / Math.max(height, 1) - 0.5;

      ctx.clearRect(0, 0, width, height);

      const fov = 560;
      const centerX = width * 0.5 - normMouseX * 90;
      const horizonY = height * 0.42 - normMouseY * 50 + Math.sin(t * 0.35) * 8;
      const camPitch = 0.32 + Math.min(scrollOffset * 0.00018, 0.14) - normMouseY * 0.08;
      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);

      // ─── 1. 3D PERSPECTIVE WAVE MESH FLOOR ───
      const projectedGrid = new Array(rows);
      const gridSpanX = isSmallScreen ? 1450 : 2300;
      const gridDepthStart = 180;
      const gridDepthStep = 84;

      for (let iz = 0; iz < rows; iz++) {
        projectedGrid[iz] = new Array(cols);
        const worldZ = gridDepthStart + iz * gridDepthStep;

        for (let ix = 0; ix < cols; ix++) {
          const u = ix / (cols - 1) - 0.5;
          const worldX = u * gridSpanX;

          // Multi-harmonic 3D wave height
          const waveY =
            Math.sin(ix * 0.42 + t * 1.15) * 28 +
            Math.cos(iz * 0.52 - t * 0.9) * 24 +
            Math.sin((ix + iz) * 0.3 + t * 0.7) * 14;

          const baseFloorY = 175 + waveY;

          // Pitch rotation around camera
          const rotY = baseFloorY * cosP - worldZ * sinP;
          const rotZ = baseFloorY * sinP + worldZ * cosP;

          if (rotZ <= 40) {
            projectedGrid[iz][ix] = null;
            continue;
          }

          const scale = fov / rotZ;
          let sx = centerX + worldX * scale;
          let sy = horizonY + rotY * scale;

          // Interactive cursor elevation ripple
          if (pointer.active) {
            const dx = sx - pointer.x;
            const dy = sy - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 48400) {
              const lift = Math.exp(-distSq / 16000) * 32;
              sy -= lift;
            }
          }

          const depthFade = Math.max(0, 1 - iz / (rows - 0.4));
          projectedGrid[iz][ix] = { sx, sy, scale, depthFade };
        }
      }

      // Draw mesh connections (wireframe ridges)
      const lineBaseAlpha = isLight ? 0.16 : 0.22;
      ctx.lineWidth = 1;

      for (let iz = 0; iz < rows; iz++) {
        for (let ix = 0; ix < cols; ix++) {
          const pt = projectedGrid[iz][ix];
          if (!pt) continue;

          const rightPt = ix + 1 < cols ? projectedGrid[iz][ix + 1] : null;
          const backPt = iz + 1 < rows ? projectedGrid[iz + 1][ix] : null;

          if (rightPt) {
            const alpha = Math.min(pt.depthFade, rightPt.depthFade) * lineBaseAlpha;
            if (alpha > 0.015) {
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(pt.sx, pt.sy);
              ctx.lineTo(rightPt.sx, rightPt.sy);
              ctx.stroke();
            }
          }

          if (backPt) {
            const alpha = Math.min(pt.depthFade, backPt.depthFade) * (lineBaseAlpha * 0.78);
            if (alpha > 0.015) {
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(pt.sx, pt.sy);
              ctx.lineTo(backPt.sx, backPt.sy);
              ctx.stroke();
            }
          }

          // Glowing vertex dots along waves
          const dotAlpha = pt.depthFade * (isLight ? 0.35 : 0.52);
          if (dotAlpha > 0.03) {
            const radius = Math.max(0.85, Math.min(2.4, pt.scale * 2.1));
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${dotAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // ─── 2. DRIFTING 3D VOLUMETRIC PARTICLES & NEURAL LINKS ───
      const projectedParticles = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.z -= p.speed;
          p.y += Math.sin(t * 0.8 + p.phase) * 0.22;
          if (p.z < 140) {
            p.z = 1280;
            p.x = (Math.random() - 0.5) * 1800;
            p.y = (Math.random() - 0.5) * 900;
          }
        }

        const scale = fov / p.z;
        const sx = width * 0.5 + (p.x - normMouseX * 140) * scale;
        const sy = height * 0.44 + (p.y - normMouseY * 100) * scale;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;

        const alpha = Math.min(0.75, Math.max(0.08, (1 - p.z / 1300) * (isLight ? 0.45 : 0.72)));
        const radius = p.size * scale * 1.45;
        projectedParticles.push({ sx, sy, alpha, radius });

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.9, Math.min(3.4, radius)), 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect nearby floating 3D nodes
      const maxLinkDistSq = isSmallScreen ? 11000 : 18500;
      for (let i = 0; i < projectedParticles.length; i++) {
        const a = projectedParticles[i];
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const bPt = projectedParticles[j];
          const dx = a.sx - bPt.sx;
          const dy = a.sy - bPt.sy;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxLinkDistSq) {
            const strength = (1 - dSq / maxLinkDistSq) * Math.min(a.alpha, bPt.alpha) * 0.42;
            if (strength > 0.02) {
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${strength.toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(bPt.sx, bPt.sy);
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="interactive-grid-container" aria-hidden="true">
      <div className="spatial-orb spatial-orb--1" />
      <div className="spatial-orb spatial-orb--2" />
      <div className="interactive-grid-ambient" />
      <canvas ref={canvasRef} className="interactive-grid-canvas" />
      <div ref={glowRef} className="interactive-grid-cursor-glow" />
    </div>
  );
};

export default InteractiveGrid;
