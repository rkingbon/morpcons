/** @mc-source  Itinerary: empty ↔ planned — the timeline stops fill one after another and each row writes out beside its stop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const stop = (y) => ({ d: circle(6, y, 1.6), origin: [6, y], planned: { fill: 1 } });
const row = (y, x2) => ({ d: line(11, y, x2, y), draw: 0.22, opacity: 0.5, planned: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'itinerary',
  title: 'Itinerary',
  category: 'trips',
  tier: 'free',
  tags: ['itinerary', 'plan', 'schedule', 'trip', 'agenda'],
  states: ['empty', 'planned'],
  duration: 620,
  parts: {
    s1: stop(4.5), s2: stop(12), s3: stop(19.5),
    link1: { d: line(6, 7.5, 6, 9) },
    link2: { d: line(6, 15, 6, 16.5) },
    r1: row(4.5, 20), r2: row(12, 18), r3: row(19.5, 19),
  },
  transitions: {
    'empty>planned': {
      s1: { span: 0.25, pop: 0.3 }, r1: { delay: 0.1, span: 0.3, ease: 'out' },
      s2: { delay: 0.3, span: 0.25, pop: 0.3 }, r2: { delay: 0.4, span: 0.3, ease: 'out' },
      s3: { delay: 0.6, span: 0.25, pop: 0.3 }, r3: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'planned>empty': {
      s3: { span: 0.4 }, r3: { span: 0.4 }, s2: { delay: 0.2, span: 0.4 }, r2: { delay: 0.2, span: 0.4 },
      s1: { delay: 0.4, span: 0.4 }, r1: { delay: 0.4, span: 0.4 },
    },
  },
}));
