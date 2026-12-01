export const SHOWCASE_DURATION_SEC = 1.05;
export const SHOWCASE_LOCK_MS = 1160;

export const showcaseEase = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const getDocumentTop = (el) => {
  let top = 0;
  let cur = el;
  while (cur) {
    top += cur.offsetTop || 0;
    cur = cur.offsetParent;
  }
  return top;
};

/**
 * Computes ordered vertical scroll waypoints covering every portfolio section
 * and each sticky card inside the Featured Projects stack, plus sub-stops for
 * sections taller than the viewport so no content is skipped on smaller screens.
 */
export const computeShowcaseStops = () => {
  const vh = window.innerHeight || 900;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  if (maxScroll <= 0) return [0];

  const rawStops = [0];

  const addElementStop = (selector, offset = -68) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const y = Math.max(0, Math.min(maxScroll, Math.round(getDocumentTop(el) + offset)));
    rawStops.push(y);
    return y;
  };

  // Featured section header (frames Card 1: Violence Detection System)
  addElementStop('#projects', -12);

  // Sticky cards inside .stacked-cards (Card 2: TalkDrop, Card 3: GrievanceOS)
  const stackContainer = document.querySelector('.stacked-cards');
  if (stackContainer) {
    const stackTop = getDocumentTop(stackContainer);
    const cards = Array.from(stackContainer.querySelectorAll('.stack-card'));
    const gap = 32;
    let cumulative = 0;

    cards.forEach((card, idx) => {
      if (idx > 0) {
        const stickyTopOffset = 88 + idx * 22;
        const cardScrollY = Math.max(0, Math.min(maxScroll, Math.round(stackTop + cumulative - stickyTopOffset)));
        rawStops.push(cardScrollY);
      }
      cumulative += card.offsetHeight + gap;
    });
  }

  addElementStop('#projects-terminal', -64);
  addElementStop('#work', -64);
  addElementStop('#education', -64);
  addElementStop('#youtube-videos', -64);
  addElementStop('#about', -64);
  addElementStop('.gh-section', -84);
  addElementStop('#contact', -64);
  rawStops.push(maxScroll);

  // Sort and deduplicate close waypoints
  const sorted = Array.from(new Set(rawStops)).sort((a, b) => a - b);
  const compact = [];
  for (const stop of sorted) {
    if (compact.length === 0 || stop - compact[compact.length - 1] > 48) {
      compact.push(stop);
    } else if (stop === maxScroll) {
      compact[compact.length - 1] = maxScroll;
    }
  }

  // Insert intermediate stops if any section spans taller than one viewport
  const maxStepSpan = Math.max(380, Math.round(vh * 0.88));
  const subStep = Math.max(320, Math.round(vh * 0.76));
  const finalStops = [];

  for (let i = 0; i < compact.length; i++) {
    const curr = compact[i];
    finalStops.push(curr);
    if (i < compact.length - 1) {
      const next = compact[i + 1];
      let cursor = curr;
      while (next - cursor > maxStepSpan) {
        cursor += subStep;
        if (next - cursor > 140) {
          finalStops.push(cursor);
        }
      }
    }
  }

  return finalStops;
};

/**
 * Finds the next waypoint strictly ahead or behind the current scroll position.
 */
export const findNextShowcaseStop = (stops, currentScroll, direction) => {
  const tolerance = 28;
  if (direction > 0) {
    for (let i = 0; i < stops.length; i++) {
      if (stops[i] > currentScroll + tolerance) return stops[i];
    }
    return null;
  }

  for (let i = stops.length - 1; i >= 0; i--) {
    if (stops[i] < currentScroll - tolerance) return stops[i];
  }
  return null;
};
