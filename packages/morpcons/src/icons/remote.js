/** @mc-source  Remote: idle ↔ pressed — the big button presses in and infrared arcs fly out of the tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const T = [12, 8];
const ir = { origin: T, opacity: 0, scale: 0.4, pressed: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'remote',
  title: 'Remote',
  category: 'audio-video',
  tier: 'free',
  tags: ['remote', 'control', 'tv', 'clicker'],
  states: ['idle', 'pressed'],
  duration: 520,
  parts: {
    body: { d: rect(8, 8, 8, 14, 2.5) },
    button: { d: circle(12, 13, 2), origin: [12, 13], pressed: { scale: 0.75, fill: 1 } },
    keys: { d: line(10.75, 18.5, 13.25, 18.5) },
    near: { d: arc(T[0], T[1], 3, 220, 320), ...ir },
    far: { d: arc(T[0], T[1], 6, 225, 315), ...ir },
  },
  timing: {
    button: { span: 0.4, ease: 'out' },
    near: { delay: 0.25, span: 0.6, ease: 'out' },
    far: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: { 'pressed>idle': { near: { delay: 0, span: 0.5 }, far: { delay: 0, span: 0.5 }, button: { delay: 0.3, span: 0.6, ease: 'outBack' } } },
  loops: {
    pressed: (t) => {
      const p = (t / 700) % 1;
      return { near: { opacity: 1 - 0.6 * p }, far: { opacity: 0.4 + 0.6 * p } };
    },
  },
}));
