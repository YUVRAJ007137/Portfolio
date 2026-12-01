import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import { profile, skillGroups } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './AboutStatement.css';

const skillsContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.025, delayChildren: 0.1 },
  },
};

const skillPill = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 22 },
  },
};

const AboutStatement = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <ViewfinderBox compact>06 // ABOUT &amp; STACK</ViewfinderBox>
          <LivingHeading as="h2" className="section-title about-title">
            Builder Behind The Terminal
          </LivingHeading>
        </motion.div>

        <div className="about-bento">
          {/* Portrait Card: 3D Tilt + Focus-Pull Entrance */}
          <Tilt3DCard
            maxTilt={5}
            floatDelay={0}
            floatDistance={4}
            wrapperClassName="about-portrait-slot"
            className="about-card about-card--portrait"
            initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="portrait-frame">
              <img
                src="/profile.jpg"
                alt="Yuvraj Chaudhari portrait"
                className="portrait-img"
              />
              <div className="portrait-vignette" aria-hidden="true" />
              <div className="portrait-overlay">
                <span className="portrait-badge live-hover-pill">
                  <i aria-hidden="true" />
                  <span>Open to Internships</span>
                </span>
                <div className="portrait-caption">
                  <strong>{profile.name}</strong>
                  <span>B.E. Artificial Intelligence</span>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Bio Terminal Card */}
          <Tilt3DCard
            maxTilt={3}
            floatDelay={0.7}
            floatDistance={3}
            className="about-card about-card--bio"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-term__bar">
              <div className="about-term__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="about-term__path">yuvraj@ai-lab: ~/philosophy.md</span>
            </div>

            <div className="about-term__body">
              <p className="about-term__cmd">
                <span>$</span> cat philosophy.md
              </p>
              <p className="about-term__copy">
                I&apos;m a Direct Second Year B.E. Artificial Intelligence student who ships software fast — from sub-100ms computer vision monitoring and encrypted messaging apps to Gemini-driven workflows. I care about clean architecture, calm dark interfaces, and building tools people actually use.
              </p>
              <div className="about-location-pill live-hover-pill">
                <span className="about-radar" aria-hidden="true">
                  <span className="about-radar__sweep" />
                  <i />
                </span>
                <FiMapPin size={14} />
                <span>{profile.location} · IST (UTC+5:30)</span>
              </div>
            </div>
          </Tilt3DCard>

          {/* Categorized Stack Matrix */}
          <Tilt3DCard
            maxTilt={3}
            floatDelay={1.3}
            floatDistance={3}
            className="about-card about-card--skills"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="skills-head">
              <h3>Technical Stack</h3>
              <span>AI · Web · Systems</span>
            </div>

            <motion.div
              className="skills-groups"
              variants={skillsContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
            >
              {skillGroups.map((group) => (
                <div key={group.title} className="skills-group">
                  <h4>{group.title}</h4>
                  <div className="skills-tags">
                    {group.items.map((item, sIdx) => (
                      <motion.span
                        key={item}
                        className="skill-pill live-hover-pill"
                        style={{ '--pill-delay': `${(sIdx % 5) * 0.4}s` }}
                        variants={skillPill}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
};

export default AboutStatement;
