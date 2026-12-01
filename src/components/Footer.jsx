import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaDiscord } from 'react-icons/fa';
import { profile } from '../data/portfolioData';
import './Footer.css';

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
              <a href="https://github.com/YUVRAJ007137" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FiGithub size={16} />
              </a>
              <a href="https://www.linkedin.com/in/yuvraj-chaudhari-tech/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FiLinkedin size={16} />
              </a>
              <a href="https://instagram.com/yuvraj007c" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FiInstagram size={16} />
              </a>
              <a href="https://discord.com/users/1000990816405307434" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                <FaDiscord size={16} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <FiMail size={16} />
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
            <a href="https://github.com/YUVRAJ007137" target="_blank" rel="noopener noreferrer">github.com/YUVRAJ007137</a>
            <a href="https://x.com/YSC_137" target="_blank" rel="noopener noreferrer">x.com/YSC_137</a>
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
