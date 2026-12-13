import React, { useEffect } from 'react';
import { FiArrowUpRight, FiClock, FiCpu, FiGithub, FiLayers, FiX } from 'react-icons/fi';
import ProjectMockup from './ProjectMockup';
import SlotText from './SlotText';
import './ProjectDrawer.css';

const DrawerCardGrid = ({ title, items }) => {
  if (!items?.length) return null;
  return (
    <div className="drawer-block">
      <h3>{title}</h3>
      <div className="drawer-surfaces">
        {items.map((item) => (
          <div key={item.title} className="drawer-surface-item">
            <strong>{item.title}</strong>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectDrawer = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-header__meta">
            <span className="drawer-badge">{project.category}</span>
            <span className="drawer-metric">{project.metric}</span>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close case study">
            <FiX size={18} />
          </button>
        </div>

        <div className="drawer-content" data-lenis-prevent>
          <div className="drawer-title-row">
            {project.logo && (
              <img
                src={project.logo}
                alt={`${project.name} app logo`}
                className="drawer-logo"
              />
            )}
            <h2 className="drawer-title">{project.name}</h2>
          </div>
          <p className="drawer-lead">{project.description}</p>

          {project.mockupType && (
            <div className="drawer-mockup">
              <ProjectMockup type={project.mockupType} />
            </div>
          )}

          <div className="drawer-stats">
            <div className="drawer-stat">
              <FiClock size={15} />
              <div>
                <small>Timeline</small>
                <strong>{project.builtIn}</strong>
              </div>
            </div>
            <div className="drawer-stat">
              <FiCpu size={15} />
              <div>
                <small>Primary Focus</small>
                <strong>{project.shortTag}</strong>
              </div>
            </div>
            <div className="drawer-stat">
              <FiLayers size={15} />
              <div>
                <small>Stack Size</small>
                <strong>{project.stack.length} Technologies</strong>
              </div>
            </div>
          </div>

          <div className="drawer-block">
            <h3>Problem &amp; Context</h3>
            <p>{project.problem}</p>
          </div>

          <div className="drawer-block">
            <h3>Architecture</h3>
            <p>{project.architecture}</p>
          </div>

          {project.systemDesign && (
            <>
              {project.systemDesign.scale && (
                <div className="drawer-block">
                  <h3>{project.systemDesign.scaleTitle || 'Production Scale'}</h3>
                  <div className="drawer-scale-grid">
                    {project.systemDesign.scale.map((item) => (
                      <div key={item.label} className="drawer-scale-card">
                        <small>{item.label}</small>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <DrawerCardGrid
                title={project.systemDesign.surfacesTitle || 'Multi-Role Surfaces'}
                items={project.systemDesign.surfaces?.map((s) => ({ title: s.role, detail: s.detail }))}
              />

              {project.systemDesign.pillars && (
                <div className="drawer-block">
                  <h3>{project.systemDesign.pillarsTitle || 'System Design & Reliability'}</h3>
                  <div className="drawer-pillars">
                    {project.systemDesign.pillars.map((pillar, idx) => (
                      <div key={pillar.title} className="drawer-pillar">
                        <div className="drawer-pillar__head">
                          <span className="drawer-pillar__num">0{idx + 1}</span>
                          <strong>{pillar.title}</strong>
                        </div>
                        <p>{pillar.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <DrawerCardGrid
                title="System Architecture & Tooling Stack"
                items={project.systemDesign.techGroups?.map((g) => ({ title: g.category, detail: g.items }))}
              />
            </>
          )}

          {project.highlights && (
            <div className="drawer-block">
              <h3>Engineering Highlights</h3>
              <ul className="drawer-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="drawer-block">
            <h3>Tech Stack</h3>
            <div className="drawer-tags">
              {project.stack.map((tech) => (
                <span key={tech} className="drawer-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          {project.liveUrl && (
            <span className="cta-frame drawer-cta-wrap">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary slot-trigger drawer-cta"
              >
                <SlotText light>{project.liveLabel ? `Open on ${project.liveLabel}` : 'Open Live Demo'}</SlotText>
                <FiArrowUpRight size={15} />
              </a>
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="drawer-github"
            >
              <FiGithub size={16} />
              <span>View Source on GitHub</span>
            </a>
          )}
        </div>
      </aside>
    </div>
  );
};

export default ProjectDrawer;
