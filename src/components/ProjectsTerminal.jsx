import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import ProjectCover from './ProjectCover';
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

const ProjectsTerminal = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const featuredProjects = useMemo(() => projects.filter((p) => p.pin), []);
  const filteredProjects = useMemo(() => {
    // Lead with work that wasn't already shown in the featured stack.
    if (activeCategory === 'All') {
      return [...projects.filter((p) => !p.pin), ...featuredProjects];
    }
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, featuredProjects]);

  const visibleProjects = expanded ? filteredProjects : filteredProjects.slice(0, 4);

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

      <section className="project-index" id="projects-terminal" aria-label="Project index">
        <header className="project-index__header">
          <div>
            <ViewfinderBox compact>02 // PROJECT ARCHIVE</ViewfinderBox>
            <LivingHeading as="h2" className="section-title">Project Index.</LivingHeading>
          </div>
          <div className="project-index__filters" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setExpanded(false);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <ul className="project-index__list" id="project-grid">
          {visibleProjects.map((proj) => (
            <li key={proj.id} className="project-entry">
              <button
                type="button"
                className="project-entry__details"
                onClick={() => onSelectProject?.(proj)}
                aria-haspopup="dialog"
              >
                <ProjectCover project={proj} />
                <span className="project-entry__name">{proj.name}</span>
                <span className="project-entry__summary">{proj.summary}</span>
              </button>
              <div className="project-entry__footer">
                <span>{proj.stack[0]}</span>
                <div className="project-entry__links">
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer"
                      aria-label={`${proj.name} live demo`} title="Live demo">
                      <FiArrowUpRight size={19} />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer"
                      aria-label={`${proj.name} GitHub repository`} title="GitHub repository">
                      <FiGithub size={17} />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {filteredProjects.length > 4 && (
          <button
            type="button"
            className="project-index__more"
            aria-controls="project-grid"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded) document.getElementById('projects-terminal')?.scrollIntoView();
              setExpanded(!expanded);
            }}
          >
            {expanded ? 'Show fewer projects' : `View all ${filteredProjects.length} projects`}
            <FiArrowRight aria-hidden="true" />
          </button>
        )}
      </section>
    </>
  );
};

export default ProjectsTerminal;
