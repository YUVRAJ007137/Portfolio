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
            lenisRef.current.scrollTo(element, { offset: -20 });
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

const resolveInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') return DEFAULT_THEME_ID;
  if (saved === 'light') return 'alabaster';
  if (saved && themes.some((t) => t.id === saved)) return saved;
  return DEFAULT_THEME_ID;
};

function App() {
  const lenisRef = useRef(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState(resolveInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.8,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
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
