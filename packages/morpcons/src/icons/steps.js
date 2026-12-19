/** @mc-source  Steps: step-1 → step-2 → step-3 — the progress line draws forward along the track and each step dot swells and fills as it is reached. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const todo = { opacity: 0.4, scale: 0.7 };
const done = { opacity: 1, scale: 1 };
const dot = (x, reach) => {
  const p = { d: circle(x, 12, 1.5), fill: 1, origin: [x, 12], ...todo };
  ['step-1', 'step-2', 'step-3'].forEach((s, i) => { p[s] = i >= reach ? done : todo; });
  return p;
};

export default registerMorpCon(defineMorpCon({
  name: 'steps',
  title: 'Steps',
  category: 'layout',
  tier: 'paid',
  tags: ['steps', 'wizard', 'stepper', 'progress', 'onboarding', 'checkout'],
  states: ['step-1', 'step-2', 'step-3'],
  duration: 600,
  parts: {
    track: { d: line(4.5, 12, 19.5, 12), opacity: 0.3 },
    progress: { d: line(4.5, 12, 19.5, 12), draw: 0, 'step-2': { draw: 0.5 }, 'step-3': { draw: 1 } },
    d1: dot(4.5, 0),
    d2: dot(12, 1),
    d3: dot(19.5, 2),
  },
  timing: {
    progress: { span: 0.6, ease: 'inOut' },
    d1: { delay: 0.5, span: 0.5, ease: 'outBack' },
    d2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    d3: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
}));
