import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiCopy, FiCpu, FiVideo } from 'react-icons/fi';
import { SiNextdotjs, SiPython, SiReact, SiTypescript } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import './Hero.css';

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

const Hero = () => {
  const [copied, setCopied] = useState(false);
  const [visualMode, setVisualMode] = useState('cinema');
  const stageRef = useRef(null);
  const scrollingRef = useRef(false);
  const scrollResetRef = useRef(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);

  useEffect(() => {
    const onScroll = () => {
      scrollingRef.current = true;
      mouseX.set(0);
      mouseY.set(0);
      clearTimeout(scrollResetRef.current);
      scrollResetRef.current = window.setTimeout(() => {
        scrollingRef.current = false;
      }, 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(scrollResetRef.current);
    };
  }, [mouseX, mouseY]);

  const handleStageMove = (e) => {
    if (scrollingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    if (stageRef.current) {
      stageRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      stageRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    }
  };

  const resetStageTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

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

          {/* 3D Hover Telemetry Strip */}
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
              <strong>&lt;100ms</strong>
              <span>Real-Time CV Pipeline</span>
            </div>
            <div className="hero__metric live-hover-pill" style={{ '--pill-delay': '1.4s' }}>
              <strong>BE AI</strong>
              <span>University of Mumbai</span>
            </div>
          </motion.div>
        </div>

        {/* Right Sculpted 3D Cinema / Neural Stage */}
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 26px)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 26px)' }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1100 }}
        >
          <div className="hero-stage-wrap">
            <motion.div
              ref={stageRef}
              className="hero-stage"
              style={{ rotateX, rotateY }}
              onMouseMove={handleStageMove}
              onMouseLeave={resetStageTilt}
            >
              <img
                src="/desk_background.png"
                alt="Yuvraj Chaudhari silhouette portrait"
                className={`hero-stage__img ${visualMode === 'neural' ? 'hero-stage__img--hidden' : ''}`}
              />
              <img
                src="/hero-art.png"
                alt="Yuvraj Chaudhari wireframe particle visualization"
                className={`hero-stage__img hero-stage__img--neural ${visualMode === 'neural' ? 'hero-stage__img--visible' : ''}`}
              />
              <div className="hero-stage__scrim" aria-hidden="true" />
              <div className="hero-stage__glare" aria-hidden="true" />

              <span className="hero-stage__tick hero-stage__tick--tl" aria-hidden="true" />
              <span className="hero-stage__tick hero-stage__tick--tr" aria-hidden="true" />
              <span className="hero-stage__tick hero-stage__tick--bl" aria-hidden="true" />
              <span className="hero-stage__tick hero-stage__tick--br" aria-hidden="true" />

              <div className="hero-stage__hud">
                <div className="hero-stage__top">
                  <span className="hero-stage__cam">
                    <i /> {visualMode === 'cinema' ? 'CAM_01 // STUDIO' : 'MESH_02 // NEURAL'}
                  </span>

                  <div className="hero-stage__switcher" role="group" aria-label="Hero visual mode">
                    <button
                      type="button"
                      className={visualMode === 'cinema' ? 'is-active' : ''}
                      onClick={() => setVisualMode('cinema')}
                    >
                      <FiVideo size={12} /> Silhouette
                    </button>
                    <button
                      type="button"
                      className={visualMode === 'neural' ? 'is-active' : ''}
                      onClick={() => setVisualMode('neural')}
                    >
                      <FiCpu size={12} /> Mesh
                    </button>
                  </div>
                </div>

                <div className="hero-stage__bottom">
                  <div>
                    <span className="hero-stage__script">Crafted for real-world impact</span>
                    <h2 className="hero-stage__caption">Engineer &amp; Filmmaker</h2>
                  </div>
                  <Link to="/#about" className="hero-stage__link slot-trigger">
                    <SlotText light>About</SlotText>
                    <FiArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
