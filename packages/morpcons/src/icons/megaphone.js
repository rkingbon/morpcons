/** @mc-source  Megaphone: idle ↔ announcing — the horn kicks and sound lines pulse out of its mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const pivot = [5, 12];
const lines = {
  s0: line(17.5, 8, 19.5, 6.5),
  s1: line(18, 12, 20.5, 12),
  s2: line(17.5, 16, 19.5, 17.5),
};

const sound = {};
Object.entries(lines).forEach(([k, d]) => {
  sound[k] = { d, origin: [16, 12], draw: 0, announcing: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'megaphone',
  title: 'Megaphone',
  category: 'communication',
  tier: 'paid',
  tags: ['megaphone', 'announcement', 'announce', 'broadcast', 'marketing', 'promote', 'loudspeaker', 'news'],
  states: ['idle', 'announcing'],
  duration: 520,
  parts: {
    // flared bell opening to the right, closed by the small mouthpiece on the left
    horn: { d: 'M 6.5 9 L 13.8 5 C 14.4 4.7 15 5 15 5.7 L 15 18.3 C 15 19 14.4 19.3 13.8 19 L 6.5 15', origin: pivot },
    mouth: { d: rect(3, 9, 3.5, 6, 1.2), origin: pivot },
    handle: { d: line(9.5, 16.5, 10.5, 20.5), origin: pivot },
    ...sound,
  },
  transitions: {
    'idle>announcing': {
      horn: { wiggle: 8 },
      mouth: { wiggle: 8 },
      handle: { wiggle: 8 },
      s0: { delay: 0.3, span: 0.45, ease: 'out' },
      s1: { delay: 0.4, span: 0.45, ease: 'out' },
      s2: { delay: 0.5, span: 0.45, ease: 'out' },
    },
    'announcing>idle': Object.fromEntries(Object.keys(sound).map((k) => [k, { span: 0.45 }])),
  },
  loops: {
    announcing: (t) => {
      const out = {};
      Object.keys(sound).forEach((k, i) => {
        const p = (t / 520 + i * 0.12) % 1;
        out[k] = { x: 1.2 * p, opacity: 1 - 0.6 * p };
      });
      return out;
    },
  },
}));
