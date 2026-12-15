/** @mc-source  Not Found: searching ↔ empty — the wobbling magnifier settles and a question mark appears in its lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const glass = { origin: [10.5, 10.5] };

export default registerMorpCon(defineMorpCon({
  name: 'not-found',
  title: 'Not Found',
  category: 'alerts',
  tier: 'paid',
  tags: ['not found', '404', 'no results', 'missing', 'empty search', 'lost'],
  states: ['searching', 'empty'],
  duration: 620,
  parts: {
    lens: { d: circle(10.5, 10.5, 7), ...glass },
    handle: { d: line(15.5, 15.5, 20.5, 20.5), ...glass },
    glint: { d: arc(10.5, 10.5, 4.2, 195, 255), ...glass, empty: { opacity: 0, draw: 0 } },
    q: { d: 'M 8.4 8.6 A 2.2 2.2 0 1 1 11.6 10.5 C 10.8 10.9 10.5 11.4 10.5 12.2', origin: [10.5, 10.5], opacity: 0, draw: 0, scale: 0.7, empty: { opacity: 1, draw: 1, scale: 1 } },
    dot: { d: circle(10.5, 14.6, 0.2), origin: [10.5, 14.6], opacity: 0, scale: 0, empty: { opacity: 1, scale: 1 } },
  },
  loops: {
    searching: (t) => {
      const s = Math.sin(t / 260);
      const w = { rotate: s * 8, x: Math.cos(t / 260) * 1 };
      return { lens: w, handle: w, glint: w };
    },
  },
  timing: {
    glint: { span: 0.4, ease: 'in' },
    q: { delay: 0.3, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: { 'searching>empty': { lens: { pop: 0.05 } } },
}));
