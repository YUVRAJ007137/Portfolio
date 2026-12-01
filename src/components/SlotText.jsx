import React from 'react';

/**
 * Dual-layer vertical slot hover label inspired by Sheryians UI buttons & nav links.
 */
const SlotText = ({ children, light = false }) => {
  return (
    <span className={`slot-text ${light ? 'slot-text--light' : ''}`}>
      <span className="slot-text__top">{children}</span>
      <span className="slot-text__bottom" aria-hidden="true">{children}</span>
    </span>
  );
};

export default SlotText;
