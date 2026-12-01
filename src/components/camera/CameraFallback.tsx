import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCpu, FiVideo } from 'react-icons/fi';
import { getThemeById, themes, type ThemeId } from '../../data/themes';
import { soundEngine } from '../../audio/soundEngine';
import type { VisualMode } from './LcdScreen';

export interface CameraFallbackProps {
  readonly theme: ThemeId;
  readonly onSelectTheme: (nextId: ThemeId) => void;
  readonly isTransitioning?: boolean;
}

/**
 * Crisp static CSS/SVG rear-view camera fallback when WebGL is unsupported or hydrating.
 */
export const CameraFallback: React.FC<CameraFallbackProps> = ({
  theme,
  onSelectTheme,
  isTransitioning = false,
}) => {
  const [visualMode, setVisualMode] = useState<VisualMode>('cinema');
  const activeDef = getThemeById(theme);
  const currentIdx = themes.findIndex((t) => t.id === activeDef.id);

  const cycleTheme = (): void => {
    const next = themes[(currentIdx + 1) % themes.length];
    if (next) onSelectTheme(next.id);
  };

  return (
    <div
      className="cam-fallback cam-fallback--rear"
      style={{ '--cam-accent': activeDef.tokens.accent, '--cam-accent-2': activeDef.tokens.accent2 } as React.CSSProperties}
      aria-label="Rear camera theme studio fallback"
    >
      {/* Top EVF Hump + Eyecup + Mirrored Top Dial */}
      <div className="cam-fallback__evf-row">
        <span className="cam-fallback__menu">MENU</span>
        <div className="cam-fallback__evf">
          <span className="cam-fallback__shoe" aria-hidden="true" />
          <span className="cam-fallback__eyecup" aria-hidden="true" />
        </div>
        <div className="cam-fallback__top-controls">
          <span className="cam-fallback__top-dial" aria-hidden="true" />
          <span className="cam-fallback__afon">AF-ON</span>
        </div>
      </div>

      {/* Rear Body Main Area: LCD (left 67%) + Grip & Control Wheel (right 33%) */}
      <div className="cam-fallback__rear-grid">
        <div className="cam-fallback__lcd">
          <img
            src={visualMode === 'cinema' ? '/desk_background.png' : '/hero-art.png'}
            alt={
              visualMode === 'cinema'
                ? 'Yuvraj Chaudhari silhouette portrait'
                : 'Yuvraj Chaudhari wireframe particle visualization'
            }
            className="cam-fallback__img"
          />
          <div className="cam-fallback__scrim" aria-hidden="true" />

          <div className="cam-fallback__hud">
            <div className="cam-lcd__top">
              <div className="cam-lcd__cam-id">
                <span className="cam-lcd__rec">
                  <i aria-hidden="true" />
                  REC
                </span>
              </div>

              <div className="cam-lcd__switch" role="group" aria-label="View mode">
                <button
                  type="button"
                  className={visualMode === 'cinema' ? 'is-active' : ''}
                  onClick={() => {
                    soundEngine.playButtonClick();
                    setVisualMode('cinema');
                  }}
                >
                  <FiVideo size={11} />
                  <span>Silhouette</span>
                </button>
                <button
                  type="button"
                  className={visualMode === 'neural' ? 'is-active' : ''}
                  onClick={() => {
                    soundEngine.playButtonClick();
                    setVisualMode('neural');
                  }}
                >
                  <FiCpu size={11} />
                  <span>Mesh</span>
                </button>
              </div>
            </div>

            <div className="cam-lcd__bottom">
              <div className="cam-lcd__telemetry">
                <span className="cam-lcd__script">Crafted for real-world impact</span>
                <h2 className="cam-lcd__caption">Engineer &amp; Filmmaker</h2>
                <span className="cam-lcd__iso">{activeDef.hudExposure}</span>
              </div>

              <Link to="/#about" className="cam-lcd__about">
                <span>About</span>
                <FiArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Textured Grip & Working 2D Control Wheel */}
        <div className="cam-fallback__grip-col">
          <span className="cam-fallback__fn-top">Fn</span>
          <div className="cam-fallback__wheel-wrap" role="group" aria-label="2D Camera Control Wheel">
            <div className="cam-fallback__wheel-ring">
              {themes.map((t) => {
                const active = t.id === activeDef.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={isTransitioning}
                    className={`cam-fallback__detent ${active ? 'is-active' : ''}`}
                    style={{ '--detent-accent': t.tokens.accent } as React.CSSProperties}
                    title={t.name}
                    aria-label={`${t.name} (${t.shortCode})`}
                    aria-pressed={active}
                    onClick={() => onSelectTheme(t.id)}
                  >
                    {t.shortCode}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="cam-fallback__wheel-fn"
              onClick={cycleTheme}
              disabled={isTransitioning}
              title="Cycle theme (Fn)"
            >
              Fn
            </button>
          </div>
          <div className="cam-fallback__bottom-btns" aria-hidden="true">
            <span>▶</span>
            <span>↺</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraFallback;
