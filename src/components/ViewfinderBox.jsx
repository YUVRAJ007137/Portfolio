import React from 'react';

/**
 * Camera / Computer-Vision viewfinder bracket highlight (L-shaped reticle corners).
 */
const ViewfinderBox = ({ children, compact = false, className = '' }) => {
  return (
    <span className={`vf-box ${compact ? 'vf-box--compact' : ''} ${className}`.trim()}>
      {children}
      <span className="vf-box__corner vf-box__corner--tl" aria-hidden="true" />
      <span className="vf-box__corner vf-box__corner--tr" aria-hidden="true" />
      <span className="vf-box__corner vf-box__corner--bl" aria-hidden="true" />
      <span className="vf-box__corner vf-box__corner--br" aria-hidden="true" />
    </span>
  );
};

export default ViewfinderBox;
