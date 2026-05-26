import React from 'react';
import { motion } from 'framer-motion';
import './YouTubeVideos.css';

/*
  To add your videos:
  1. Replace the VIDEO_ID with your actual YouTube video ID (the part after v= in the URL)
  2. Thumbnails are auto-fetched from YouTube using the video ID
  3. Update title, views, and likes with real stats
*/
const creations = [
  {
    id: 1,
    videoId: "u-bY88rpU-g",
    title: "DESTINATION UNKNOWN | Sci-Fi Short Film",
    views: "104",
    likes: "21",
  },
  
];

// Duplicate for seamless infinite loop
const marqueeItems = [...creations, ...creations];

const YouTubeVideos = () => {
  return (
    <motion.section
      className="yt-videos"
      id="youtube-videos"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="yt-videos__header-wrap">
        <motion.div
          className="yt-videos__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-num">04</span>
          <h2 className="section-title">YouTube Videos</h2>
          <p className="section-sub">Videos I've published on YouTube</p>
        </motion.div>
      </div>

      {/* Infinite horizontal scroll marquee */}
      <div className="yt-marquee">
        <div className="yt-marquee__track">
          {marqueeItems.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={`https://www.youtube.com/watch?v=${item.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-card"
            >
              <div className="yt-card__thumbnail">
                <img
                  src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              <div className="yt-card__info">
                <h3 className="yt-card__title">{item.title}</h3>
                <div className="yt-card__stats">
                  <span className="yt-card__stat">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    </svg>
                    {item.views} Views
                  </span>
                  <span className="yt-card__dot">•</span>
                  <span className="yt-card__stat">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                      <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                    </svg>
                    {item.likes} Likes
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default YouTubeVideos;
