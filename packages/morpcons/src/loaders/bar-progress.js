/** @mc-source  Bar progress: an indeterminate segment slides through a faint track, stretching and shrinking. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const X0 = 3;
const X1 = 21;
const at = (u) => X0 + (X1 - X0) * clamp(u);

// A segment whose head and tail run the track on staggered easings; positions
// run slightly past both ends so it enters and leaves by growing / shrinking.
function segment(p, start, lag, span) {
  const head = -0.06 + 1.12 * ease(clamp((p - start) / span));
  const tail = -0.06 + 1.12 * ease(clamp((p - start - lag) / span));
  const a = at(tail);
  const b = at(head);
  return { d: line(a, 12, b, 12), opacity: clamp((b - a) / 5) };
}

export default registerLoader(defineLoader({
  name: 'bar-progress',
  title: 'Indeterminate bar',
  category: 'bars',
  tier: 'free',
  tags: ['progress', 'bar', 'indeterminate', 'material', 'linear', 'loading'],
  duration: 1800,
  still: 0.24,
  parts: {
    track: { d: line(X0, 12, X1, 12), opacity: 0.2 },
    a: { d: line(X0, 12, X0, 12), opacity: 0 },
    b: { d: line(X0, 12, X0, 12), opacity: 0 },
  },
  frame(p) {
    return {
      // Long, lazy sweep first, then a short quick one chasing it out.
      a: segment(p, 0, 0.14, 0.5),
      b: segment(p, 0.52, 0.1, 0.38),
    };
  },
}));
