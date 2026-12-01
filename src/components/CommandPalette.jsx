import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheck,
  FiCode,
  FiCopy,
  FiDroplet,
  FiExternalLink,
  FiFileText,
  FiMusic,
  FiSearch,
  FiVolume2,
  FiVolumeX,
  FiX,
} from 'react-icons/fi';
import { profile, projects } from '../data/portfolioData';
import { themes } from '../data/themes';
import { useSound } from '../context/SoundContext';
import './CommandPalette.css';

const CommandPalette = ({ isOpen, onClose, onSelectProject, theme, onSelectTheme }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { bgmStatus, sfxEnabled, toggleBgm, toggleSfx, playButtonClick } = useSound();

  const commands = useMemo(() => {
    const navItems = [
      { id: 'home', group: 'Navigate', label: 'Go to Hero', hint: 'Top', action: () => navigate('/') },
      { id: 'projects', group: 'Navigate', label: 'Card Stack Projects', hint: '#projects', action: () => navigate('/#projects') },
      { id: 'terminal', group: 'Navigate', label: 'Projects Terminal', hint: '#projects-terminal', action: () => navigate('/#projects-terminal') },
      { id: 'work', group: 'Navigate', label: 'Experience & Education', hint: '#work', action: () => navigate('/#work') },
      { id: 'about', group: 'Navigate', label: 'About & Stack', hint: '#about', action: () => navigate('/#about') },
      { id: 'notes', group: 'Navigate', label: 'Engineering Notes', hint: '/blog', action: () => navigate('/blog') },
      { id: 'contact', group: 'Navigate', label: 'Contact & Inquiry', hint: '#contact', action: () => navigate('/#contact') },
    ];

    const projectItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.name,
      hint: p.stack.slice(0, 2).join(' · '),
      icon: 'code',
      action: () => onSelectProject(p),
    }));

    const themeItems = themes.map((t) => ({
      id: `theme-${t.id}`,
      group: 'Themes',
      label: `[${t.shortCode}] Theme: ${t.name}${t.id === theme ? ' (Active)' : ''}`,
      hint: `${t.mood} · ${t.hudExposure}`,
      icon: 'theme',
      action: () => onSelectTheme(t.id),
    }));

    const audioItems = [
      {
        id: 'toggle-bgm',
        group: 'Audio',
        label:
          bgmStatus === 'playing'
            ? 'Ambient Studio BGM: Playing (Pause)'
            : bgmStatus === 'standby'
              ? 'Ambient Studio BGM: Ready (Play)'
              : 'Ambient Studio BGM: Muted (Play)',
        hint: 'Background Music',
        icon: 'music',
        keepOpen: true,
        action: () => toggleBgm(),
      },
      {
        id: 'toggle-sfx',
        group: 'Audio',
        label: `Camera Click SFX: ${sfxEnabled ? 'On (Mute)' : 'Muted (Enable)'}`,
        hint: 'Shutter & Dial',
        icon: sfxEnabled ? 'volume-on' : 'volume-off',
        keepOpen: true,
        action: () => toggleSfx(),
      },
    ];

    const quickActions = [
      {
        id: 'copy-email',
        group: 'Actions',
        label: copied ? 'Copied yuvrajsc42@gmail.com!' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: copied ? 'check' : 'copy',
        keepOpen: true,
        action: async () => {
          playButtonClick();
          await navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'github',
        group: 'Links',
        label: 'Open GitHub (@YUVRAJ007137)',
        hint: 'External',
        icon: 'external',
        action: () => window.open(`https://github.com/${profile.githubUsername}`, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: 'external',
        action: () => window.open('https://www.linkedin.com/in/yuvraj-chaudhari-tech/', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navItems, ...projectItems, ...themeItems, ...audioItems, ...quickActions];
  }, [bgmStatus, copied, navigate, onSelectProject, onSelectTheme, playButtonClick, sfxEnabled, theme, toggleBgm, toggleSfx]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const chosen = filtered[activeIndex];
        chosen.action();
        if (!chosen.keepOpen) onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  const renderIcon = (iconType) => {
    switch (iconType) {
      case 'code':
        return <FiCode size={15} />;
      case 'copy':
        return <FiCopy size={15} />;
      case 'check':
        return <FiCheck size={15} />;
      case 'theme':
        return <FiDroplet size={15} />;
      case 'music':
        return <FiMusic size={15} />;
      case 'volume-on':
        return <FiVolume2 size={15} />;
      case 'volume-off':
        return <FiVolumeX size={15} />;
      case 'external':
        return <FiExternalLink size={15} />;
      default:
        return <FiFileText size={15} />;
    }
  };

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick navigation">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-header">
          <FiSearch className="cmd-header__icon" size={16} />
          <input
            type="text"
            className="cmd-input"
            placeholder="Jump to project, switch theme, or navigate..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button type="button" className="cmd-close" onClick={onClose} aria-label="Close palette">
            <FiX size={16} />
          </button>
        </div>

        <div className="cmd-list" data-lenis-prevent>
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching command for &ldquo;{query}&rdquo;</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item ${idx === activeIndex ? 'cmd-item--active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.action();
                  if (!item.keepOpen) onClose();
                }}
              >
                <span className="cmd-item__left">
                  <span className="cmd-item__icon">{renderIcon(item.icon)}</span>
                  <span className="cmd-item__group">{item.group}</span>
                  <span className="cmd-item__label">{item.label}</span>
                </span>
                <span className="cmd-item__right">
                  <span className="cmd-item__hint">{item.hint}</span>
                  <FiArrowRight size={13} />
                </span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
