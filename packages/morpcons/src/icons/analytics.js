/** @mc-source  Analytics: idle ↔ analyzing — the magnifier glides over the last bar, which grows up into the lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = 3.5;
const lens = (x, y) => circle(x, y, R);
const handle = (x, y) => line(x + 2.6, y + 2.6, x + 5.5, y + 5.5);

export default registerMorpCon(defineMorpCon({
  name: 'analytics',
  title: 'Analytics',
  category: 'data-visuals',
  tier: 'free',
  tags: ['analytics', 'insights', 'analysis', 'report', 'stats'],
  states: ['idle', 'analyzing'],
  duration: 600,
  parts: {
    bar1: { d: line(4.5, 20.5, 4.5, 15.5) },
    bar2: { d: line(9, 20.5, 9, 13.5) },
    bar3: { d: line(13.5, 20.5, 13.5, 17), analyzing: { d: line(13.5, 20.5, 13.5, 8) } },
    lens: { d: lens(16.5, 7), analyzing: { d: lens(13.5, 7) } },
    handle: { d: handle(16.5, 7), analyzing: { d: handle(13.5, 7) } },
  },
  loops: {
    analyzing: (t) => {
      const s = Math.sin((t / 1400) * Math.PI * 2) * 0.6;
      return { lens: { x: s }, handle: { x: s } };
    },
  },
  transitions: {
    'idle>analyzing': {
      lens: { span: 0.6, ease: 'inOut' }, handle: { span: 0.6, ease: 'inOut' },
      bar3: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'analyzing>idle': {
      bar3: { span: 0.55 },
      lens: { delay: 0.3, span: 0.7 }, handle: { delay: 0.3, span: 0.7 },
    },
  },
}));
