import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import { engineeringNotes, projects } from '../data/portfolioData';
import ViewfinderBox from '../components/ViewfinderBox';
import { LivingHeading, Tilt3DCard } from '../components/MotionPrimitives';
import './Blog.css';

const Blog = ({ onSelectProject }) => {
  const [showXWidget, setShowXWidget] = useState(false);

  useEffect(() => {
    if (!showXWidget) return;
    if (!document.getElementById('twitter-widget-script')) {
      const script = document.createElement('script');
      script.id = 'twitter-widget-script';
      script.src = 'https://platform.twitter.com/widgets.js';
      script.async = true;
      script.charset = 'utf-8';
      document.body.appendChild(script);
    } else if (window.twttr?.widgets) {
      window.twttr.widgets.load();
    }
  }, [showXWidget]);

  const openLinkedProject = (slug) => {
    const match = projects.find((p) => p.slug === slug);
    if (match && onSelectProject) onSelectProject(match);
  };

  return (
    <main className="blog-page">
      <div className="blog-page__inner">
        <motion.div
          className="blog-header"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ViewfinderBox compact>ENGINEERING NOTES</ViewfinderBox>
          <LivingHeading as="h1" className="section-title blog-title">
            Build Logs &amp; Architecture
          </LivingHeading>
          <p className="section-sub blog-sub">
            Short technical notes from shipping real-time computer vision, encrypted communication, and Gemini AI apps.
          </p>
        </motion.div>

        <div className="blog-notes">
          {engineeringNotes.map((note, idx) => (
            <Tilt3DCard
              key={note.id}
              as="article"
              maxTilt={2.5}
              floatDelay={idx * 0.6}
              floatDistance={3}
              className="note-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="note-card__meta">
                <span className="note-card__tag">{note.tag}</span>
                <span>{note.date} · {note.readTime}</span>
              </div>
              <h2 className="note-card__title">{note.title}</h2>
              <p className="note-card__excerpt">{note.excerpt}</p>
              <ul className="note-card__points">
                {note.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
              <div className="note-card__foot">
                <button
                  type="button"
                  className="note-card__btn"
                  onClick={() => openLinkedProject(note.projectSlug)}
                >
                  <FiBookOpen size={14} />
                  <span>Open Related Case Study</span>
                  <FiArrowRight size={14} />
                </button>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* X / Twitter Feed Companion Card */}
        <section className="blog-x-box">
          <div className="blog-x-box__head">
            <div>
              <span className="section-eyebrow">BUILDING IN PUBLIC</span>
              <h3>Updates on X (@YSC_137)</h3>
            </div>
            <div className="blog-x-box__actions">
              <button
                type="button"
                className="blog-x-toggle"
                onClick={() => setShowXWidget((prev) => !prev)}
              >
                {showXWidget ? 'Hide Embedded Feed' : 'Load Live X Embed'}
              </button>
              <a
                href="https://x.com/YSC_137"
                target="_blank"
                rel="noopener noreferrer"
                className="blog-x-link"
              >
                Open @YSC_137 <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {showXWidget && (
            <div className="blog-x-embed">
              <a
                className="twitter-timeline"
                data-theme="dark"
                data-height="600"
                data-chrome="nofooter noheader transparent noborders"
                href="https://twitter.com/YSC_137?ref_src=twsrc%5Etfw"
              >
                Tweets by @YSC_137
              </a>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Blog;
