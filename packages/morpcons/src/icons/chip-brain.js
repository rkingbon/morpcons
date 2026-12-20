/** @mc-source  Chip → AI — the pins pull in, the square die swells into a brain and its core folds into the centre crease. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Brain seen from above: two lobes with bumpy edges, notched top and bottom. 16 points clockwise from the top notch.
const brain = [
  [12, 5.2, 0.2], [14.6, 3.8], [17.6, 4.9], [19.3, 7.8], [20.2, 11], [19.7, 14.2], [18.7, 17.3], [15.6, 19.8],
  [12, 19, 0.2], [8.4, 19.8], [5.3, 17.3], [4.3, 14.2], [3.8, 11], [4.7, 7.8], [6.4, 4.9], [9.4, 3.8],
];
// Chip die: rounded square, 16 points lined up with the brain.
const die = align(resample([[5.5, 5.5, 0.3], [18.5, 5.5, 0.3], [18.5, 18.5, 0.3], [5.5, 18.5, 0.3]], 16), brain);
// Core: a small square that closes into the centre crease (a zero-width outline, there and back).
const core = [[9.5, 9.5, 0.2], [14.5, 9.5, 0.2], [14.5, 14.5, 0.2], [9.5, 14.5, 0.2]];
const crease = [[12, 5.6, 0], [12, 12, 0], [12, 18.6, 0], [12, 12, 0]];

const pin = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), ai: { draw: 0 } });
const open = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'chip-brain',
  title: 'Chip to Brain',
  category: 'tech',
  tier: 'paid',
  tags: ['chip', 'cpu', 'brain', 'ai', 'artificial intelligence', 'machine learning', 'processor', 'smart', 'neural'],
  states: ['chip', 'ai'],
  duration: 680,
  parts: {
    body: { d: blob(die), ai: { d: blob(brain) } },
    core: { d: blob(core), ai: { d: blob(crease) } },
    foldL: { d: open([[9.2, 7.4], [7.2, 9.6], [9.4, 12.2], [7.6, 15.4]]), draw: 0, ai: { draw: 1 } },
    foldR: { d: open([[14.8, 8.6], [16.8, 11.8], [14.6, 14.4], [16.4, 16.6]]), draw: 0, ai: { draw: 1 } },
    pT1: pin(9.5, 2, 9.5, 5.5), pT2: pin(14.5, 2, 14.5, 5.5),
    pB1: pin(9.5, 22, 9.5, 18.5), pB2: pin(14.5, 22, 14.5, 18.5),
    pL1: pin(2, 9.5, 5.5, 9.5), pL2: pin(2, 14.5, 5.5, 14.5),
    pR1: pin(22, 9.5, 18.5, 9.5), pR2: pin(22, 14.5, 18.5, 14.5),
  },
  timing: Object.fromEntries(['pT1', 'pT2', 'pB1', 'pB2', 'pL1', 'pL2', 'pR1', 'pR2'].map((k) => [k, { span: 0.35 }])),
  loops: {
    ai: (t) => ({ body: { scale: 1 + 0.02 * Math.sin(t / 300) }, foldL: { scale: 1 + 0.02 * Math.sin(t / 300) }, foldR: { scale: 1 + 0.02 * Math.sin(t / 300) } }),
  },
  transitions: {
    'chip>ai': {
      body: { delay: 0.2, span: 0.7, ease: 'outBack' },
      core: { delay: 0.2, span: 0.65, ease: 'inOut' },
      foldL: { delay: 0.65, span: 0.35, ease: 'out' },
      foldR: { delay: 0.65, span: 0.35, ease: 'out', pop: 0.15 },
    },
    'ai>chip': {
      foldL: { span: 0.25 },
      foldR: { span: 0.25 },
      body: { delay: 0.1, span: 0.65, ease: 'inOut' },
      core: { delay: 0.15, span: 0.6, ease: 'inOut' },
      ...Object.fromEntries(['pT1', 'pR1', 'pB2', 'pL2', 'pT2', 'pR2', 'pB1', 'pL1'].map((k, i) => [k, { delay: 0.6 + i * 0.025, span: 0.2 }])),
    },
  },
}));
