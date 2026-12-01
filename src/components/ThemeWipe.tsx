import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './ThemeWipe.css';

const REPEAT_COUNT = 12;

export const ThemeWipe: React.FC = () => {
  const { wipeState } = useTheme();

  if (!wipeState.active || !wipeState.targetTheme) {
    return null;
  }

  const label = `GRADING → ${wipeState.targetTheme.name.toUpperCase()} ◆`;
  const styleVars = {
    '--wipe-accent': wipeState.targetTheme.tokens.accent,
    '--wipe-accent-2': wipeState.targetTheme.tokens.accent2,
    '--wipe-on': wipeState.targetTheme.accentOn,
    '--wipe-duration': `${wipeState.durationMs}ms`,
  } as React.CSSProperties;

  return (
    <div
      key={wipeState.wipeId}
      className="theme-wipe"
      style={styleVars}
      aria-hidden="true"
    >
      <div className="theme-wipe__perf theme-wipe__perf--left" />
      <div className="theme-wipe__track">
        {Array.from({ length: REPEAT_COUNT }, (_, idx) => (
          <span key={idx} className="theme-wipe__chunk">
            {label}
          </span>
        ))}
      </div>
      <div className="theme-wipe__perf theme-wipe__perf--right" />
    </div>
  );
};

export default ThemeWipe;
