/** @mc-source  Recenter: off-center ↔ centered — the position dot slides back into the crosshair and the ring snaps tight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const ticks = (r) => [line(12, 2, 12, 12 - r), line(22, 12, 12 + r, 12), line(12, 22, 12, 12 + r), line(2, 12, 12 - r, 12)].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'recenter',
  title: 'Recenter',
  category: 'maps',
  tier: 'free',
  tags: ['recenter', 'my', 'position', 'focus', 'crosshair'],
  states: ['off-center', 'centered'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 7.5), centered: { d: circle(12, 12, 6.5) } },
    ticks: { d: ticks(7.5), centered: { d: ticks(6.5) } },
    dot: { d: circle(14.8, 9.2, 1.6), centered: { d: circle(12, 12, 2.6), fill: 1 } },
  },
  transitions: {
    'off-center>centered': { dot: { span: 0.7, ease: 'outBack' }, ring: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0.06 }, ticks: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'centered>off-center': { ring: { span: 0.5 }, ticks: { span: 0.5 }, dot: { delay: 0.2, span: 0.8, ease: 'out' } },
  },
}));
