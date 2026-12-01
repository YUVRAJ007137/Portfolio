import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight, FiCommand, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { profile } from '../data/portfolioData';
import { getThemeById, themes } from '../data/themes';
import { useSound } from '../context/SoundContext';
import SlotText from './SlotText';
import './Navbar.css';

const Navbar = ({ onOpenPalette, theme, onSelectTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { bgmPlaying, bgmStatus, sfxEnabled, toggleBgm, toggleSfx } = useSound();

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);

      if (window.location.pathname === '/') {
        if (current < 240) {
          setActiveSection('home');
          return;
        }
        const sections = ['projects', 'work', 'about', 'contact'];
        for (const id of [...sections].reverse()) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < 320) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    document.body.style.overflow = '';
  }, [menuOpen]);

  const links = [
    { href: '/', label: 'Home', match: 'home' },
    { href: '/#projects', label: 'Projects', match: 'projects' },
    { href: '/#work', label: 'Experience', match: 'work' },
    { href: '/#about', label: 'About', match: 'about' },
    { href: '/blog', label: 'Notes', match: 'blog' },
  ];

  const isActive = (match) => {
    if (location.pathname === '/blog') return match === 'blog';
    return location.pathname === '/' && activeSection === match;
  };

  const activeTheme = getThemeById(theme);

  const focusCameraDial = () => {
    const dialRadio = document.querySelector('#camera-mode-radiogroup input:checked');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (dialRadio instanceof HTMLElement) {
      dialRadio.focus({ preventScroll: true });
    }
  };

  const bgmLabel =
    bgmStatus === 'playing'
      ? 'Ambient BGM playing — click to pause'
      : bgmStatus === 'standby'
        ? 'Ambient BGM ready — click to play'
        : 'Ambient BGM muted — click to play';

  return (
    <>
      <header className={`nav-bar ${scrolled ? 'nav-bar--scrolled' : ''}`}>
        <div className="nav-bar__inner">
          <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <span className="nav-brand__mark" aria-hidden="true">
              YC
              <span className="nav-brand__dot" />
            </span>
            <span className="nav-brand__text">
              <span className="nav-brand__name">Yuvraj Chaudhari</span>
              <span className="nav-brand__sub">AI &amp; Full-Stack</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`nav-link slot-trigger ${isActive(item.match) ? 'nav-link--active' : ''}`}
              >
                <SlotText>{item.label}</SlotText>
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="nav-audio-group" role="group" aria-label="Portfolio audio controls">
              <button
                type="button"
                data-bgm-toggle
                data-bgm-state={bgmStatus}
                className={`nav-audio-btn ${bgmPlaying ? 'is-playing' : ''} ${bgmStatus === 'muted' ? 'is-muted' : ''}`}
                onClick={toggleBgm}
                aria-pressed={bgmPlaying}
                aria-label={bgmLabel}
                title={bgmLabel}
              >
                <span className="nav-audio-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>BGM</span>
              </button>

              <span className="nav-audio-divider" aria-hidden="true" />

              <button
                type="button"
                data-sfx-state={sfxEnabled ? 'on' : 'off'}
                className={`nav-sfx-btn ${sfxEnabled ? 'is-active' : ''}`}
                onClick={toggleSfx}
                aria-pressed={sfxEnabled}
                aria-label={sfxEnabled ? 'Camera click SFX on — click to mute' : 'Camera click SFX muted — click to enable'}
                title={sfxEnabled ? 'Camera SFX On' : 'Camera SFX Muted'}
              >
                {sfxEnabled ? <FiVolume2 size={13} aria-hidden="true" /> : <FiVolumeX size={13} aria-hidden="true" />}
                <span className="nav-sfx-btn__label">SFX</span>
              </button>
            </div>

            <button
              type="button"
              className="nav-theme-badge"
              onClick={focusCameraDial}
              title={`Active theme: ${activeTheme.name} — controlled on the hero 3D camera dial`}
              aria-label={`Active theme ${activeTheme.name}. Jump to camera mode dial`}
            >
              <span
                className="nav-theme-badge__dot"
                style={{ backgroundColor: activeTheme.tokens.accent }}
                aria-hidden="true"
              />
              <span>{activeTheme.shortCode} · {activeTheme.name}</span>
            </button>

            <button
              type="button"
              className="nav-cmd-btn"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Quick Navigation (Ctrl+K)"
            >
              <FiCommand size={13} />
              <span>K</span>
            </button>

            <Link to="/#contact" className="nav-hire-btn slot-trigger">
              <SlotText light>Let&apos;s talk</SlotText>
              <FiArrowUpRight size={14} />
            </Link>
          </div>

          <div className="nav-mobile-controls">
            <button
              type="button"
              data-bgm-toggle
              data-bgm-state={bgmStatus}
              className={`nav-mobile-audio ${bgmPlaying ? 'is-playing' : ''} ${bgmStatus === 'muted' ? 'is-muted' : ''}`}
              onClick={toggleBgm}
              aria-pressed={bgmPlaying}
              aria-label={bgmLabel}
              title={bgmLabel}
            >
              <span className="nav-audio-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>

            <button
              type="button"
              className="nav-theme-badge nav-theme-badge--compact"
              onClick={focusCameraDial}
              aria-label={`Active theme ${activeTheme.name}. Jump to camera mode dial`}
              title={`Theme: ${activeTheme.name}`}
            >
              <span
                className="nav-theme-badge__dot"
                style={{ backgroundColor: activeTheme.tokens.accent }}
                aria-hidden="true"
              />
              <span>{activeTheme.shortCode}</span>
            </button>

            <button
              type="button"
              className="nav-mobile-cmd"
              onClick={onOpenPalette}
              aria-label="Open command menu"
            >
              <FiCommand size={16} />
            </button>

            <button
              type="button"
              className={`nav-burger ${menuOpen ? 'nav-burger--open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer__inner">
          {links.map((item, idx) => (
            <Link
              key={item.href}
              to={item.href}
              className="mobile-drawer__link"
              style={{ transitionDelay: menuOpen ? `${idx * 0.06 + 0.08}s` : '0s' }}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-drawer__num">0{idx + 1}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          <Link
            to="/#contact"
            className="mobile-drawer__link"
            style={{ transitionDelay: menuOpen ? `${links.length * 0.06 + 0.08}s` : '0s' }}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mobile-drawer__num">06</span>
            <span>Contact</span>
          </Link>

          <div className="mobile-drawer__themes">
            <span className="mobile-drawer__themes-label">Theme &amp; Studio Audio</span>
            <div className="mobile-drawer__themes-grid">
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`mobile-theme-chip ${theme === t.id ? 'is-active' : ''}`}
                  onClick={() => onSelectTheme(t.id)}
                >
                  <i style={{ backgroundColor: t.swatches[1] }} />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>

            <div className="mobile-drawer__audio-row">
              <button
                type="button"
                data-bgm-toggle
                className={`mobile-theme-chip ${bgmPlaying ? 'is-active' : ''}`}
                onClick={toggleBgm}
                aria-pressed={bgmPlaying}
              >
                <span className={`nav-audio-eq nav-audio-eq--sm ${bgmPlaying ? 'is-playing' : ''}`} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>BGM: {bgmStatus === 'playing' ? 'On' : bgmStatus === 'standby' ? 'Ready' : 'Off'}</span>
              </button>

              <button
                type="button"
                className={`mobile-theme-chip ${sfxEnabled ? 'is-active' : ''}`}
                onClick={toggleSfx}
                aria-pressed={sfxEnabled}
              >
                {sfxEnabled ? <FiVolume2 size={12} aria-hidden="true" /> : <FiVolumeX size={12} aria-hidden="true" />}
                <span>Camera SFX: {sfxEnabled ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>

          <div className="mobile-drawer__footer">
            <a href={`mailto:${profile.email}`} className="mobile-drawer__email" onClick={() => setMenuOpen(false)}>
              {profile.email}
            </a>
            <span className="mobile-drawer__loc">{profile.location}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
