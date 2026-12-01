import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import InteractiveGrid from './components/InteractiveGrid';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ProjectDrawer from './components/ProjectDrawer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import { DEFAULT_THEME_ID, themes } from './data/themes';
import {
  SHOWCASE_DURATION_SEC,
  computeShowcaseStops,
  findNextShowcaseStop,
  showcaseEase,
} from './utils/showcaseScroll';
import './index.css';

const ScrollHandler = ({ lenisRef }) => {
  const location = useLocation();

  useEffect(() => {
    const scrollTarget = () => {
      if (location.hash) {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(element, {
              offset: id === 'projects' ? -12 : -64,
              duration: SHOWCASE_DURATION_SEC,
              easing: showcaseEase,
            });
          } else {
            element.scrollIntoView({ behavior: 'smooth' });
          }
          return;
        }
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    };

    const timer = setTimeout(scrollTarget, 60);
    return () => clearTimeout(timer);
  }, [location, lenisRef]);

  return null;
};

const THEME_STORAGE_KEY = 'yc_theme_v2';

const resolveInitialTheme = () => {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark') return DEFAULT_THEME_ID;
  if (saved === 'light') return 'alabaster';
  if (saved && themes.some((t) => t.id === saved)) return saved;
  return DEFAULT_THEME_ID;
};

function App() {
  const lenisRef = useRef(null);
  const lastWheelTimeRef = useRef(performance.now());
  const keyLockUntilRef = useRef(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState(resolveInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  // Silky velocity-capped Lenis scroll so rapid flicks glide at a steady showcase pace
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      lerp: 0.055,
      smoothWheel: true,
      syncTouch: false,
      anchors: {
        offset: -64,
        duration: SHOWCASE_DURATION_SEC,
        easing: showcaseEase,
      },
      virtualScroll: (data) => {
        if (prefersReducedMotion) return true;
        if (window.location.pathname !== '/') return true;
        if (data.event.ctrlKey) return true;
        if (document.body.style.overflow === 'hidden') return true;

        const targetEl = data.event.target instanceof HTMLElement ? data.event.target : null;
        if (
          targetEl?.closest(
            '[data-lenis-prevent], .cmd-backdrop, .drawer-backdrop, .theater-backdrop, .theme-sel__menu, .mobile-drawer'
          )
        ) {
          return true;
        }

        if (!data.event.type.includes('wheel')) return true;
        if (Math.abs(data.deltaX) > Math.abs(data.deltaY) || data.deltaY === 0) return true;

        const now = performance.now();
        const dt = Math.min(120, Math.max(8, now - lastWheelTimeRef.current));
        lastWheelTimeRef.current = now;

        // Meter target scroll rate (~620 px/s max) & max 280px lead ahead of current viewport
        const maxImpulse = Math.max(8, (dt / 1000) * 620);
        const clampedDelta = Math.sign(data.deltaY) * Math.min(Math.abs(data.deltaY), maxImpulse);
        const currentLead = lenis.targetScroll - lenis.animatedScroll;

        if (Math.sign(clampedDelta) === Math.sign(currentLead) && Math.abs(currentLead) > 280) {
          if (data.event.cancelable) data.event.preventDefault();
          return false;
        }

        data.deltaY = clampedDelta;
        return true;
      },
    });
    lenisRef.current = lenis;

    // Paced keyboard showcase navigation (ArrowDown / PageDown / Space)
    const onKeyScroll = (e) => {
      if (prefersReducedMotion || window.location.pathname !== '/') return;
      if (document.body.style.overflow === 'hidden') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      let dir = 0;
      if (e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)) {
        dir = 1;
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)) {
        dir = -1;
      }

      if (dir !== 0) {
        e.preventDefault();
        const now = performance.now();
        if (now < keyLockUntilRef.current) return;
        const stops = computeShowcaseStops();
        const targetY = findNextShowcaseStop(stops, lenis.animatedScroll ?? window.scrollY, dir);
        if (targetY !== null) {
          keyLockUntilRef.current = now + 950;
          lenis.scrollTo(targetY, { duration: SHOWCASE_DURATION_SEC, easing: showcaseEase });
        }
      }
    };

    window.addEventListener('keydown', onKeyScroll);

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('keydown', onKeyScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <ScrollHandler lenisRef={lenisRef} />
      <InteractiveGrid theme={theme} />
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        theme={theme}
        onSelectTheme={setTheme}
      />

      <Routes>
        <Route path="/" element={<Home onSelectProject={setSelectedProject} />} />
        <Route path="/blog" element={<Blog onSelectProject={setSelectedProject} />} />
      </Routes>

      <Footer />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        theme={theme}
        onSelectTheme={setTheme}
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </BrowserRouter>
  );
}

export default App;
