/** @mc-source  Factory: idle ↔ running — smoke puffs rise from the chimney and the windows light up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const body = 'M 3 21 L 3 13 L 7.5 10 L 7.5 13 L 12 10 L 12 13 L 16 10.3 L 16 9 L 20 9 L 20 21 Z';

const WIN = [6.5, 11, 15.5];
const windows = {};
const winOn = {};
const winOff = {};
WIN.forEach((x, i) => {
  windows[`w${i}`] = { d: circle(x, 17, 0.6), fill: 1, opacity: 0.35, running: { d: circle(x, 17, 0.9), opacity: 1 } };
  winOn[`w${i}`] = { delay: 0.1 + i * 0.12, span: 0.4, ease: 'out', pop: 0.15 };
  winOff[`w${i}`] = { delay: i * 0.06, span: 0.4 };
});

export default registerMorpCon(defineMorpCon({
  name: 'factory',
  title: 'Factory',
  category: 'architecture',
  tier: 'free',
  tags: ['factory', 'industry', 'manufacturing', 'plant', 'production'],
  states: ['idle', 'running'],
  duration: 620,
  parts: {
    body: { d: body },
    ...windows,
    puff1: { d: circle(18, 8, 0), origin: [18.5, 5.3], opacity: 0, running: { d: circle(18.5, 5.3, 0.9), opacity: 1 } },
    puff2: { d: circle(18, 8, 0), origin: [15.8, 3.4], opacity: 0, running: { d: circle(15.8, 3.4, 0.7), opacity: 1 } },
  },
  loops: {
    running: (t) => {
      const a = Math.sin(t / 420);
      const b = Math.sin(t / 420 + 1.6);
      return {
        puff1: { y: -0.4 * (a + 1), x: -0.3 * (a + 1), scale: 1 + 0.08 * a },
        puff2: { y: -0.15 * (b + 1), x: -0.4 * (b + 1), opacity: 0.75 + 0.25 * b },
      };
    },
  },
  transitions: {
    'idle>running': {
      ...winOn,
      puff1: { delay: 0.2, span: 0.5, ease: 'outBack' },
      puff2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'running>idle': {
      puff2: { span: 0.4 },
      puff1: { delay: 0.15, span: 0.45 },
      ...winOff,
    },
  },
}));
