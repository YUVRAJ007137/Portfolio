import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './MotionPrimitives.css';

/**
 * Interactive 3D perspective card with spring cursor tilt and specular glare.
 * Tilts smoothly only on intentional pointer hover (reset when scrolling so cards never jitter).
 */
export const Tilt3DCard = ({
  children,
  className = '',
  wrapperClassName = '',
  as = 'div',
  maxTilt = 4.5,
  ...rest
}) => {
  const cardRef = useRef(null);
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springX = useSpring(mx, { stiffness: 180, damping: 24 });
  const springY = useSpring(my, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);

  useEffect(() => {
    const onScroll = () => {
      isScrollingRef.current = true;
      mx.set(0);
      my.set(0);
      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
      }, 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(scrollTimerRef.current);
    };
  }, [mx, my]);

  const handleMouseMove = (e) => {
    if (isScrollingRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    cardRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <div className={`tilt3d-perspective ${wrapperClassName}`.trim()}>
      <MotionTag
        ref={cardRef}
        className={`tilt3d-card ${className}`.trim()}
        style={{
          rotateX,
          rotateY,
          ...rest.style,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        <span className="tilt3d-glare" aria-hidden="true" />
        {children}
      </MotionTag>
    </div>
  );
};

/**
 * Heading wrapper giving words a crisp interactive hover lift and subtle glow cadence
 * without continuous vertical text-wobble during page scrolling.
 */
export const LivingHeading = ({
  children,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}) => {
  let counter = 0;

  const mapNode = (item, keyPrefix = 'w') => {
    if (typeof item === 'string') {
      return item.split(/(\s+)/).map((token, idx) => {
        if (/^\s+$/.test(token) || token === '') return token;
        const wordIdx = counter++;
        return (
          <span
            key={`${keyPrefix}-${wordIdx}-${idx}`}
            className="living-word"
            style={{ '--word-delay': `${(delay + wordIdx * 0.25).toFixed(2)}s` }}
          >
            {token}
          </span>
        );
      });
    }

    if (React.isValidElement(item)) {
      if (item.type === 'br') {
        return <br key={`${keyPrefix}-br-${counter++}`} />;
      }
      const wordIdx = counter++;
      return (
        <span
          key={`${keyPrefix}-el-${wordIdx}`}
          className="living-word living-word--el"
          style={{ '--word-delay': `${(delay + wordIdx * 0.25).toFixed(2)}s` }}
        >
          {item}
        </span>
      );
    }

    return item;
  };

  return (
    <Tag className={`living-heading ${className}`.trim()}>
      {React.Children.map(children, (child, i) => mapNode(child, `c${i}`))}
    </Tag>
  );
};
