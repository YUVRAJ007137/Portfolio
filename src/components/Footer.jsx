import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import { profile, socialProfiles } from '../data/portfolioData';
import SocialIcon from './SocialIcon';
import './Footer.css';

const connectIds = new Set(['github', 'googledev', 'awsbuilder', 'hack2skill', 'buymeacoffee']);

const Footer = () => {
  return (
    <footer className="footer-shell">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="footer-brand__mark">YC</span>
              <span>Yuvraj Chaudhari</span>
            </Link>
            <p className="footer-tagline">
              Full-Stack &amp; AI Engineer shipping fast, functional software from Maharashtra, India.
            </p>
            <div className="footer-icons">
              {socialProfiles.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                >
                  <SocialIcon id={s.id} size={16} />
                </a>
              ))}
              <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                <FiMail size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <Link to="/">Home</Link>
            <Link to="/#projects">Featured Work</Link>
            <Link to="/#projects-terminal">Terminal Index</Link>
            <Link to="/#work">Experience</Link>
          </div>

          <div className="footer-col">
            <h4>Profile</h4>
            <Link to="/#education">Education</Link>
            <Link to="/#about">About &amp; Stack</Link>
            <Link to="/blog">Engineering Notes</Link>
            <Link to="/#contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href="https://x.com/YSC_137" target="_blank" rel="noopener noreferrer">x.com/YSC_137</a>
            {socialProfiles
              .filter((s) => connectIds.has(s.id))
              .map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.shortLabel}
                </a>
              ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {profile.name}</span>
          <span>Made with curiosity &amp; late nights · Press ⌘K to navigate</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
