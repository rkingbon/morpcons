/** @mc-source  Call Layout: speaker ↔ grid — the big speaker tile splits into a 2×2 gallery while the speaker fades out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const big = rect(3, 3, 18, 18, 2.5);
const tile = (x, y) => rect(x, y, 7, 7, 2);

export default registerMorpCon(defineMorpCon({
  name: 'call-grid',
  title: 'Call Layout',
  category: 'messaging',
  tier: 'paid',
  tags: ['gallery view', 'speaker view', 'layout', 'video call', 'tiles', 'participants'],
  states: ['speaker', 'grid'],
  duration: 560,
  parts: {
    t0: { d: big, grid: { d: tile(3, 3) } },
    t1: { d: big, opacity: 0, grid: { d: tile(14, 3), opacity: 1 } },
    t2: { d: big, opacity: 0, grid: { d: tile(3, 14), opacity: 1 } },
    t3: { d: big, opacity: 0, grid: { d: tile(14, 14), opacity: 1 } },
    head: { d: circle(12, 10, 3), origin: [12, 12], grid: { scale: 0.3, opacity: 0 } },
    shoulders: { d: 'M 6.5 21 A 5.5 5 0 0 1 17.5 21', origin: [12, 18], grid: { scale: 0.3, opacity: 0 } },
  },
  transitions: {
    'speaker>grid': {
      head: { span: 0.35, ease: 'in' },
      shoulders: { span: 0.35, ease: 'in' },
      t0: { delay: 0.2, span: 0.8, ease: 'outBack' },
      t1: { delay: 0.2, span: 0.8, ease: 'outBack' },
      t2: { delay: 0.25, span: 0.75, ease: 'outBack' },
      t3: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'grid>speaker': {
      t0: { span: 0.65 },
      t1: { span: 0.65 },
      t2: { span: 0.65 },
      t3: { span: 0.65 },
      head: { delay: 0.5, span: 0.5, ease: 'outBack' },
      shoulders: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
