import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './ExperienceTimeline.css';

const ExperienceTimeline = () => {
  return (
    <section className="trajectory-section" id="work">
      <div className="trajectory-inner">
        <motion.div
          className="trajectory-aside"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <ViewfinderBox compact>03 // EXPERIENCE</ViewfinderBox>
          <LivingHeading as="h2" className="section-title trajectory-title">
            Where I&apos;ve Built
          </LivingHeading>
          <p className="section-sub">
            Hands-on engineering internships and technical leadership across mobile development and campus innovation.
          </p>
        </motion.div>

        <div className="trajectory-cards" style={{ perspective: 950 }}>
          {experiences.map((exp, idx) => (
            <Tilt3DCard
              key={exp.company}
              as="article"
              maxTilt={3.5}
              floatDelay={idx * 0.9}
              floatDistance={3.5}
              className="trajectory-card"
              initial={{ opacity: 0, y: 36, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="trajectory-card__top">
                <span className="trajectory-card__year">{exp.year}</span>
                <span className="trajectory-card__loc">{exp.location}</span>
              </div>
              <h3 className="trajectory-card__title">{exp.company}</h3>
              <p className="trajectory-card__role">{exp.role}</p>
              <p className="trajectory-card__summary">{exp.summary}</p>
              <div className="trajectory-card__tags">
                {exp.tags.map((tag, tIdx) => (
                  <span
                    key={tag}
                    className="trajectory-card__tag live-hover-pill"
                    style={{ '--pill-delay': `${tIdx * 0.35}s` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
