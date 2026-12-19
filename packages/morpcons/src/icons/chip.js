/** @mc-source  Chip: idle ↔ removed — the top chip's x presses and the pill shrinks away while the chip below slides up into its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X = (cx, cy, s = 1) => `${line(cx - s, cy - s, cx + s, cy + s)} ${line(cx + s, cy - s, cx - s, cy + s)}`;
const gone = { opacity: 0, scale: 0.2 };
const slide = { x: 2, y: -5 };

export default registerMorpCon(defineMorpCon({
  name: 'chip',
  title: 'Chip',
  category: 'layout',
  tier: 'paid',
  tags: ['chip', 'tag', 'pill', 'filter chip', 'token', 'label'],
  states: ['idle', 'removed'],
  duration: 640,
  parts: {
    pillA: { d: rect(3, 4, 18, 6, 3), origin: [12, 7], removed: gone },
    labelA: { d: line(6.5, 7, 12, 7), origin: [12, 7], removed: gone },
    xA: { d: X(17, 7), origin: [17, 7], removed: { opacity: 0, scale: 0.2, x: -5 } },
    pillB: { d: rect(3, 14, 16, 6, 3), removed: slide },
    labelB: { d: line(6.5, 17, 10, 17), removed: slide },
    xB: { d: X(15, 17), removed: slide },
  },
  timing: {
    xA: { span: 0.45, ease: 'in', pop: -0.3 },
    pillA: { delay: 0.1, span: 0.45, ease: 'in' },
    labelA: { delay: 0.1, span: 0.4, ease: 'in' },
    pillB: { delay: 0.4, span: 0.6, ease: 'outBack' },
    labelB: { delay: 0.42, span: 0.58, ease: 'outBack' },
    xB: { delay: 0.44, span: 0.56, ease: 'outBack' },
  },
  transitions: {
    'removed>idle': {
      pillB: { delay: 0, span: 0.5, ease: 'inOut' }, labelB: { delay: 0, span: 0.5, ease: 'inOut' }, xB: { delay: 0, span: 0.5, ease: 'inOut' },
      pillA: { delay: 0.4, span: 0.6, ease: 'outBack' }, labelA: { delay: 0.45, span: 0.55, ease: 'outBack' }, xA: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0 },
    },
  },
}));
