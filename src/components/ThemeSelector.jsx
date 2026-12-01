import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiChevronDown, FiDroplet } from 'react-icons/fi';
import { DEFAULT_THEME_ID, themes } from '../data/themes';
import './ThemeSelector.css';

const ThemeSelector = ({ theme, onSelectTheme, compact = false }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const activeTheme = themes.find((t) => t.id === theme) || themes.find((t) => t.id === DEFAULT_THEME_ID) || themes[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div className="theme-sel" ref={wrapRef}>
      <button
        type="button"
        className={`theme-sel__trigger ${compact ? 'theme-sel__trigger--compact' : ''} ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select website theme"
        title={`Theme: ${activeTheme.name}`}
      >
        <span
          className="theme-sel__dot"
          style={{ backgroundColor: activeTheme.swatches[1] }}
          aria-hidden="true"
        />
        {!compact && (
          <>
            <span className="theme-sel__label">{activeTheme.name}</span>
            <FiChevronDown size={13} className="theme-sel__chev" />
          </>
        )}
        {compact && <FiDroplet size={15} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="theme-sel__menu"
            role="listbox"
            aria-label="Portfolio themes"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="theme-sel__head">
              <span>Website Theme</span>
              <small>{themes.length} presets</small>
            </div>

            <div className="theme-sel__list" data-lenis-prevent>
              {themes.map((item) => {
                const isSelected = item.id === activeTheme.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`theme-sel__option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      onSelectTheme(item.id);
                      setOpen(false);
                    }}
                  >
                    <span className="theme-sel__swatches" aria-hidden="true">
                      {item.swatches.map((hex, i) => (
                        <i key={i} style={{ backgroundColor: hex }} />
                      ))}
                    </span>

                    <span className="theme-sel__meta">
                      <strong>{item.name}</strong>
                      <small>{item.mood}</small>
                    </span>

                    {isSelected && (
                      <span className="theme-sel__check">
                        <FiCheck size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
