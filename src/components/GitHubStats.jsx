import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowUpRight, FiFolder, FiGitBranch, FiStar, FiUsers } from 'react-icons/fi';
import { profile } from '../data/portfolioData';
import { Tilt3DCard } from './MotionPrimitives';
import './GitHubStats.css';

const CACHE_KEY = 'yc_github_cache_v2';
const CACHE_TTL = 30 * 60 * 1000;

const FALLBACK_STATS = {
  repositories: 24,
  followers: 9,
  following: 9,
  topLanguages: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'PHP'],
};

const CountUpNumber = ({ target, active }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <>{display}</>;
};

const GitHubStats = ({ username = profile.githubUsername }) => {
  const [stats, setStats] = useState({ ...FALLBACK_STATS, loading: true, live: false });
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '-60px' });

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < CACHE_TTL && active) {
            setStats({ ...cached.data, loading: false, live: true });
            return;
          }
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
        ]);

        if (!userRes.ok) throw new Error('GitHub user API limit');
        const userData = await userRes.json();

        let topLanguages = FALLBACK_STATS.topLanguages;
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          const counts = {};
          for (const repo of reposData) {
            if (!repo.language) continue;
            counts[repo.language] = (counts[repo.language] || 0) + 1;
          }
          const langs = Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .map(([lang]) => lang)
            .slice(0, 5);
          if (langs.length > 0) topLanguages = langs;
        }

        const nextData = {
          repositories: userData.public_repos ?? FALLBACK_STATS.repositories,
          followers: userData.followers ?? FALLBACK_STATS.followers,
          following: userData.following ?? FALLBACK_STATS.following,
          topLanguages,
        };

        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: nextData }));
        if (active) setStats({ ...nextData, loading: false, live: true });
      } catch {
        if (active) setStats({ ...FALLBACK_STATS, loading: false, live: false });
      }
    };

    loadStats();
    return () => {
      active = false;
    };
  }, [username]);

  const metrics = [
    { label: 'Public Repos', value: stats.repositories, icon: <FiFolder size={16} /> },
    { label: 'Followers', value: stats.followers, icon: <FiUsers size={16} /> },
    { label: 'Following', value: stats.following, icon: <FiGitBranch size={16} /> },
  ];

  return (
    <section className="gh-section" aria-label="GitHub engineering activity" ref={cardRef}>
      <Tilt3DCard
        as="a"
        maxTilt={2.5}
        floatDistance={3}
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="gh-card__head">
          <div className="gh-card__brand">
            <span className="gh-card__dot" aria-hidden="true" />
            <span className="gh-card__handle">github.com/{username}</span>
            <span className="gh-card__status">
              {stats.loading ? 'Syncing…' : stats.live ? 'Live API' : 'Cached Snapshot'}
            </span>
          </div>
          <span className="gh-card__open">
            Profile <FiArrowUpRight size={14} />
          </span>
        </div>

        <div className="gh-card__grid">
          {metrics.map((m, mIdx) => (
            <div key={m.label} className="gh-metric live-hover-pill" style={{ '--pill-delay': `${mIdx * 0.45}s` }}>
              <span className="gh-metric__icon">{m.icon}</span>
              <div>
                <strong className="gh-metric__val">
                  <CountUpNumber target={m.value} active={inView} />
                </strong>
                <span className="gh-metric__lbl">{m.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gh-card__langs">
          <span className="gh-card__langs-label">
            <FiStar size={12} /> Active Languages:
          </span>
          <div className="gh-card__lang-list">
            {stats.topLanguages.map((lang, i) => (
              <motion.span
                key={lang}
                className="gh-card__lang live-hover-pill"
                style={{ '--pill-delay': `${i * 0.35}s` }}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.2 + i * 0.05 }}
              >
                {lang}
              </motion.span>
            ))}
          </div>
        </div>
      </Tilt3DCard>
    </section>
  );
};

export default GitHubStats;
