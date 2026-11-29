/** @mc-source  Brain: idle ↔ thinking — sparks light up the folds and travel across both hemispheres. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const mirror = (d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${Math.round((24 - parseFloat(x)) * 1000) / 1000} ${y}`);

const left =
  'M 12 5.2 C 11.3 3.8 9.2 3.5 8.1 4.7 C 6.2 4.5 4.7 6.2 5.2 8.1 C 3.5 8.9 3.2 11.4 4.4 12.6 C 3.2 13.9 3.5 16.4 5.5 17 C 5.7 19 7.9 20.4 9.8 19.6 C 10.6 20.4 11.6 20.1 12 19.2';
const foldL1 = 'M 8 8.6 C 9.4 8.6 10.2 9.4 10.2 10.6';
const foldL2 = 'M 6.6 14.6 C 8.2 14.6 9.2 13.8 9.4 12.8';

const sparks = {
  p0: { at: [8.6, 11.8] },
  p1: { at: [15.4, 9.2] },
  p2: { at: [15.6, 15.4] },
};

export default registerMorpCon(defineMorpCon({
  name: 'brain',
  title: 'Brain',
  category: 'ai',
  tier: 'paid',
  tags: ['brain', 'ai', 'thinking', 'mind', 'intelligence', 'reasoning', 'idea', 'smart'],
  states: ['idle', 'thinking'],
  duration: 520,
  parts: {
    left: { d: left },
    right: { d: mirror(left) },
    mid: { d: line(12, 5.2, 12, 19.2) },
    fL1: { d: foldL1 },
    fL2: { d: foldL2 },
    fR1: { d: mirror(foldL1) },
    fR2: { d: mirror(foldL2) },
    ...Object.fromEntries(Object.entries(sparks).map(([k, { at }]) => [k, { d: circle(at[0], at[1], 0.35), fill: 1, origin: at, scale: 0, opacity: 0, thinking: { scale: 1, opacity: 1 } }])),
  },
  timing: {
    p0: { delay: 0.2, span: 0.6, ease: 'outBack' },
    p1: { delay: 0.3, span: 0.6, ease: 'outBack' },
    p2: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'idle>thinking': { left: { pop: 0.05 }, right: { pop: 0.05 }, mid: { pop: 0.05 } },
  },
  loops: {
    thinking: (t) => {
      const P = 1400;
      const s = (ph) => {
        const q = ((t / P + ph) % 1 + 1) % 1;
        return { scale: 0.4 + 0.9 * Math.sin(q * Math.PI), opacity: Math.sin(q * Math.PI) };
      };
      const fold = (ph) => ({ opacity: 0.45 + 0.55 * (0.5 + 0.5 * Math.cos((t / P + ph) * Math.PI * 2)) });
      return {
        p0: { ...s(0), y: -1.5 * Math.sin((t / P) * Math.PI * 2) },
        p1: { ...s(0.33), x: 1.2 * Math.cos((t / P) * Math.PI * 2) },
        p2: { ...s(0.66), x: -1.2 * Math.sin((t / P) * Math.PI * 2) },
        fL1: fold(0), fL2: fold(0.25), fR1: fold(0.5), fR2: fold(0.75),
      };
    },
  },
}));
