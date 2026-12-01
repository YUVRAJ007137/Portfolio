import React, { Component, Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiCopy } from 'react-icons/fi';
import { SiNextdotjs, SiPython, SiReact, SiTypescript } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import CameraFallback from './camera/CameraFallback';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import './Hero.css';

const LazyCameraScene = lazy(() => import('./camera/CameraScene'));

class CameraErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const headlineContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const headlineWord = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const Hero = ({ onOpenPalette }) => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { theme, themes, isTransitioning, setTheme } = useTheme();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleRadioKeyDown = (e) => {
    const idx = themes.findIndex((t) => t.id === theme);
    if (idx === -1) return;

    let nextIdx = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % themes.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + themes.length) % themes.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = themes.length - 1;
    }

    if (nextIdx >= 0) {
      e.preventDefault();
      const targetTheme = themes[nextIdx];
      setTheme(targetTheme.id);
      const nextInput = e.currentTarget.querySelector(`input[value="${targetTheme.id}"]`);
      if (nextInput instanceof HTMLElement) nextInput.focus();
    }
  };

  const fallbackEl = (
    <CameraFallback
      theme={theme}
      onSelectTheme={setTheme}
      isTransitioning={isTransitioning}
    />
  );

  return (
    <section className="hero" id="top">
      <div className="hero__ambient" aria-hidden="true" />

      <div className="hero__split">
        {/* Left Editorial Column */}
        <div className="hero__left">
          <motion.div
            className="hero__status live-hover-pill"
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero__status-dot" aria-hidden="true" />
            <span>Available for AI &amp; Full-Stack Internships</span>
          </motion.div>

          <motion.h1
            className="hero__title living-heading"
            variants={headlineContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word" style={{ '--word-delay': '0s' }}>Building</span>
            </motion.span>{' '}
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word living-word--el" style={{ '--word-delay': '0.28s' }}>
                <ViewfinderBox>Intelligent</ViewfinderBox>
              </span>
            </motion.span>
            <br />
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word" style={{ '--word-delay': '0.56s' }}>Software</span>
            </motion.span>{' '}
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word" style={{ '--word-delay': '0.84s' }}>That</span>
            </motion.span>{' '}
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word" style={{ '--word-delay': '1.12s' }}>Ships</span>
            </motion.span>{' '}
            <motion.span className="hero__word" variants={headlineWord}>
              <span className="living-word" style={{ '--word-delay': '1.4s' }}>
                Fast.<span className="hero__cursor" aria-hidden="true">_</span>
              </span>
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            I&apos;m Yuvraj Chaudhari, a full-stack developer and AI engineering student based between Chalisgaon and Mumbai. I build practical web apps, vision systems, and products from scratch.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="cta-frame">
              <a href="#projects" className="cta-primary slot-trigger">
                <SlotText light>Explore Projects</SlotText>
                <FiArrowRight size={16} />
              </a>
            </span>

            <button
              type="button"
              className="hero__secondary-btn"
              onClick={handleCopyEmail}
            >
              {copied ? <FiCheck size={15} className="hero__btn-ok" /> : <FiCopy size={15} />}
              <span>{copied ? 'Email Copied' : profile.email}</span>
            </button>

            <div className="hero__stack-row" aria-label="Core stack">
              <span className="live-hover-pill" style={{ '--pill-delay': '0s' }} title="React"><SiReact size={15} /></span>
              <span className="live-hover-pill" style={{ '--pill-delay': '0.5s' }} title="TypeScript"><SiTypescript size={13} /></span>
              <span className="live-hover-pill" style={{ '--pill-delay': '1s' }} title="Next.js"><SiNextdotjs size={15} /></span>
              <span className="live-hover-pill" style={{ '--pill-delay': '1.5s' }} title="Python"><SiPython size={15} /></span>
            </div>
          </motion.div>

          {/* Telemetry Strip */}
          <motion.div
            className="hero__metrics"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__metric live-hover-pill" style={{ '--pill-delay': '0s' }}>
              <strong>12+</strong>
              <span>Live Systems Shipped</span>
            </div>
            <div className="hero__metric live-hover-pill" style={{ '--pill-delay': '0.7s' }}>
              <strong>0 &rarr; 1</strong>
              <span>Product Management</span>
            </div>
            <div className="hero__metric live-hover-pill" style={{ '--pill-delay': '1.4s' }}>
              <strong>BE AI</strong>
              <span>University of Mumbai</span>
            </div>
          </motion.div>
        </div>

        {/* Right Procedural 3D Digital Camera + Top Mode Dial */}
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Visually hidden accessible Mode Dial radiogroup synced with 3D dial & keyboard */}
          <div
            id="camera-mode-radiogroup"
            className="hero-dial-a11y"
            role="radiogroup"
            aria-label="Camera Mode Dial Theme Selector"
            onKeyDown={handleRadioKeyDown}
          >
            {themes.map((item) => (
              <label key={item.id} className="hero-dial-a11y__option">
                <input
                  type="radio"
                  name="camera-mode-dial"
                  value={item.id}
                  checked={theme === item.id}
                  disabled={isTransitioning}
                  onChange={() => setTheme(item.id)}
                />
                <span>
                  {item.shortCode} · {item.name}
                </span>
              </label>
            ))}
          </div>

          <CameraErrorBoundary fallback={fallbackEl}>
            <Suspense fallback={fallbackEl}>
              <LazyCameraScene
                onNavigateAbout={() => navigate('/#about')}
                onNavigateProjects={() => navigate('/#projects')}
                onOpenPalette={onOpenPalette}
              />
            </Suspense>
          </CameraErrorBoundary>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
