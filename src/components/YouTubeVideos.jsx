import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiEye, FiFilm, FiHeart, FiPlay, FiX } from 'react-icons/fi';
import { videos } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './YouTubeVideos.css';

const YouTubeVideos = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const featured = videos[0];

  useEffect(() => {
    if (!activeVideo) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section className="media-section" id="youtube-videos">
      <div className="media-inner">
        <motion.div
          className="media-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <ViewfinderBox compact>05 // CREATIVE WORK</ViewfinderBox>
          <LivingHeading as="h2" className="section-title media-title">
            Filmmaking &amp; Media
          </LivingHeading>
          <p className="section-sub">
            Beyond code — directing and pacing sci-fi stories sharpens how I design lighting, motion, and user emotion.
          </p>
        </motion.div>

        <div className="media-grid">
          <Tilt3DCard
            as="button"
            type="button"
            maxTilt={4}
            floatDelay={0}
            floatDistance={4}
            wrapperClassName="media-grid-slot"
            className="media-player-card"
            onClick={() => setActiveVideo(featured)}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="media-player-card__thumb">
              <img
                src={`https://img.youtube.com/vi/${featured.videoId}/hqdefault.jpg`}
                alt={featured.title}
                loading="lazy"
              />
              <div className="media-player-card__scrim" aria-hidden="true" />
              <span className="media-player-card__play">
                <FiPlay size={22} />
              </span>
              <span className="media-player-card__script">{featured.category}</span>
            </div>

            <div className="media-player-card__meta">
              <div>
                <h3>{featured.title}</h3>
                <p>{featured.caption}</p>
              </div>
              <div className="media-player-card__stats">
                <span><FiEye size={14} /> {featured.views} views</span>
                <span><FiHeart size={14} /> {featured.likes} likes</span>
              </div>
            </div>
          </Tilt3DCard>

          <Tilt3DCard
            as="aside"
            maxTilt={4}
            floatDelay={0.9}
            floatDistance={4}
            wrapperClassName="media-grid-slot"
            className="media-story-card"
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="media-story-card__icon live-hover-pill">
              <FiFilm size={20} />
            </div>
            <span className="media-story-card__eyebrow">Why Creative Media Matters</span>
            <h3>Cinematography meets interface engineering.</h3>
            <p>
              Directing a short film requires strict framing, rhythmic pacing, and deliberate contrast — the exact principles behind readable dark interfaces and snappy micro-interactions.
            </p>
            <div className="media-story-card__actions">
              <button
                type="button"
                className="media-watch-btn slot-trigger"
                onClick={() => setActiveVideo(featured)}
              >
                <SlotText light>Watch In Theater</SlotText>
                <FiPlay size={14} />
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${featured.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="media-yt-link"
              >
                Open on YouTube <FiArrowUpRight size={14} />
              </a>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {activeVideo && (
        <div
          className="theater-backdrop"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="theater-modal" onClick={(e) => e.stopPropagation()}>
            <div className="theater-modal__bar">
              <span>{activeVideo.title}</span>
              <button type="button" onClick={() => setActiveVideo(null)} aria-label="Close video player">
                <FiX size={18} />
              </button>
            </div>
            <div className="theater-modal__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default YouTubeVideos;
