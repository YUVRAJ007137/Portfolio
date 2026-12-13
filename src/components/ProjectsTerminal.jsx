import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiGithub, FiTerminal } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import ProjectMockup from './ProjectMockup';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './ProjectsTerminal.css';

const categories = ['All', 'AI / ML', 'Full-Stack', 'Systems'];

const StickyCard = ({ proj, idx, total, scrollYProgress, onSelectProject }) => {
  const targetScale = 1 - (total - 1 - idx) * 0.04;
  const start = idx / total;
  const scale = useTransform(scrollYProgress, [start, 1], [1, targetScale]);
  const variant = (idx % 3) + 1;
  const surfaceClass = `stack-card--${variant}`;

  return (
    <motion.article
      className={`stack-card ${surfaceClass}`}
      style={{
        scale,
        top: `calc(88px + ${idx * 22}px)`,
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stack-card__body">
        <div>
          <div className="stack-card__badges">
            <span className="stack-card__badge live-hover-pill" style={{ '--pill-delay': `${idx * 0.4}s` }}>
              {proj.shortTag}
            </span>
            <span className="stack-card__meta">{proj.metric}</span>
            <span className="stack-card__meta">{proj.builtIn}</span>
          </div>

          <div className="stack-card__title-row">
            {proj.logo && (
              <img
                src={proj.logo}
                alt={`${proj.name} app logo`}
                className="stack-card__logo"
              />
            )}
            <LivingHeading as="h3" className="stack-card__title" delay={idx * 0.3}>
              {proj.name}
            </LivingHeading>
          </div>
          <p className="stack-card__desc">{proj.description}</p>
        </div>

        <div className="stack-card__bottom">
          <div className="stack-card__stack">
            {proj.stack.map((tech, tIdx) => (
              <span
                key={tech}
                className="stack-card__tech live-hover-pill"
                style={{ '--pill-delay': `${tIdx * 0.3}s` }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="stack-card__actions">
            <button
              type="button"
              className="stack-card__inspect slot-trigger"
              onClick={() => onSelectProject?.(proj)}
            >
              <SlotText light={variant !== 2}>Case Study</SlotText>
              <FiArrowRight size={14} />
            </button>

            <div className="stack-card__links">
              {proj.liveUrl && (
                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="stack-card__ext">
                  {proj.liveLabel || 'Live'} <FiArrowUpRight size={14} />
                </a>
              )}
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="stack-card__ext">
                  <FiGithub size={14} /> Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="stack-card__visual">
        <Tilt3DCard maxTilt={5} floatDelay={idx * 0.8} floatDistance={4} className="stack-card__mockup-tilt">
          <ProjectMockup type={proj.mockupType} />
        </Tilt3DCard>
      </div>
    </motion.article>
  );
};

const terminalListVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.08 },
  },
};

const terminalRowVariants = {
  hidden: { opacity: 0, x: -18 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
};

const ProjectsTerminal = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const featuredProjects = useMemo(() => projects.filter((p) => p.pin), []);
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Part 1: 3D Scroll-Linked Card Stack Showcase */}
      <section className="featured-wrap" id="projects">
        <div className="featured-inner">
          <motion.div
            className="featured-header"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="featured-header__left">
              <ViewfinderBox compact>01 // CARD STACK CASE STUDIES</ViewfinderBox>
              <LivingHeading as="h2" className="featured-header__title">
                Flagship Builds In Production.
              </LivingHeading>
            </div>
            <p className="featured-header__sub">
              Scroll to stack through five production systems spanning 5K+ Play Store hyperlocal commerce, Microsoft Store WebRTC streaming, real-time OpenCV detection, encrypted messaging, and Gemini AI triage.
            </p>
          </motion.div>

          <div className="stacked-cards" ref={stackRef}>
            {featuredProjects.map((proj, idx) => (
              <StickyCard
                key={proj.id}
                proj={proj}
                idx={idx}
                total={featuredProjects.length}
                scrollYProgress={scrollYProgress}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: 3D Interactive Terminal Index */}
      <section className="terminal-section" id="projects-terminal">
        <div className="terminal-section__inner">
          <motion.div
            className="terminal-section__header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <div>
              <span className="section-eyebrow">02 // COMPLETE REPOSITORY INDEX</span>
              <LivingHeading as="h2" className="section-title terminal-section__title">
                Projects Terminal
              </LivingHeading>
            </div>

            <div className="terminal-filters" role="tablist" aria-label="Filter projects by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`terminal-filter ${activeCategory === cat ? 'terminal-filter--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <Tilt3DCard
            maxTilt={2.2}
            disableFloat
            className="terminal-box"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="terminal-box__bar">
              <div className="terminal-box__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-box__cmd">
                <FiTerminal size={13} />
                ~/yuvraj/projects $ ls -la --filter={activeCategory.toLowerCase().replace(/\s+/g, '')}
              </span>
              <span className="terminal-box__count">{filteredProjects.length} repos</span>
            </div>

            <motion.div
              key={activeCategory}
              className="terminal-rows"
              variants={terminalListVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
            >
              {filteredProjects.map((proj) => (
                <motion.div key={proj.id} className="terminal-row" variants={terminalRowVariants}>
                  <button
                    type="button"
                    className="terminal-row__main"
                    onClick={() => onSelectProject?.(proj)}
                  >
                    <span className={`terminal-row__pin ${proj.pin ? 'terminal-row__pin--star' : ''}`} aria-hidden="true">
                      {proj.pin ? '★' : '▸'}
                    </span>
                    <span className="terminal-row__name">{proj.name}</span>
                    <span className="terminal-row__tag">[{proj.stack[0]}]</span>
                    <span className="terminal-row__desc">{proj.description}</span>
                    <span className="terminal-row__time">{proj.builtIn}</span>
                    <span className="terminal-row__arrow" aria-hidden="true">
                      Inspect <FiArrowRight size={13} />
                    </span>
                  </button>

                  <div className="terminal-row__ext">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${proj.name} live demo`}
                        title="Live Demo"
                      >
                        <FiArrowUpRight size={15} />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${proj.name} GitHub repository`}
                        title="GitHub Repository"
                      >
                        <FiGithub size={15} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="terminal-box__footer">
              <span>Click any row to open architecture breakdown</span>
              <span className="terminal-box__cursor">
                ~/yuvraj/projects $ <i />
              </span>
            </div>
          </Tilt3DCard>
        </div>
      </section>
    </>
  );
};

export default ProjectsTerminal;
