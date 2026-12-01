import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './Education.css';

const Education = () => {
  return (
    <section className="trajectory-section" id="education">
      <div className="trajectory-inner">
        <motion.div
          className="trajectory-aside"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <ViewfinderBox compact>04 // EDUCATION</ViewfinderBox>
          <LivingHeading as="h2" className="section-title trajectory-title">
            Academic Core
          </LivingHeading>
          <p className="section-sub">
            Formal grounding in Computer Engineering followed by a Direct Second Year specialization in Artificial Intelligence.
          </p>
        </motion.div>

        <div className="edu-timeline">
          <motion.div
            className="edu-timeline__rail"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
          />
          {educationData.map((edu, idx) => (
            <div key={edu.id} className="edu-card-slot">
              <motion.span
                className="edu-card__node"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.16 + idx * 0.16 }}
              />
              <Tilt3DCard
                as="article"
                maxTilt={3.5}
                floatDelay={idx * 0.8}
                floatDistance={3.5}
                className="edu-card"
                initial={{ opacity: 0, x: 34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.12 + idx * 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="edu-card__top">
                  <span className="edu-card__year">{edu.year}</span>
                  {edu.badge && (
                    <span className="edu-card__badge live-hover-pill" style={{ '--pill-delay': `${idx * 0.5}s` }}>
                      {edu.badge}
                    </span>
                  )}
                </div>
                <h3 className="edu-card__degree">{edu.degree}</h3>
                <h4 className="edu-card__school">{edu.institution}</h4>
                <p className="edu-card__details">{edu.details}</p>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
