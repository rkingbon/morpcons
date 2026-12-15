/** @mc-source  Migration: pending → applied — the arrow carries the data over; the target fills in and the source fades. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead } from '../shapes.js';

const can = (x) => {
  const r = x + 7;
  return `M ${x} 12 A 3.5 1.5 0 0 1 ${r} 12 A 3.5 1.5 0 0 1 ${x} 12 M ${x} 12 L ${x} 19 A 3.5 1.5 0 0 0 ${r} 19 L ${r} 12`;
};

export default registerMorpCon(defineMorpCon({
  name: 'migration',
  title: 'Migration',
  category: 'developer',
  tier: 'paid',
  tags: ['migration', 'database', 'migrate', 'schema change', 'upgrade', 'move'],
  states: ['pending', 'applied'],
  duration: 600,
  parts: {
    source: { d: can(2.5), origin: [6, 15.5], applied: { opacity: 0.35 } },
    target: { d: can(14.5), origin: [18, 15.5], opacity: 0.35, applied: { opacity: 1 } },
    arrow: { d: arc(12, 9.5, 6, 195, 345), origin: [12, 6] },
    head: { d: arcHead(12, 9.5, 6, 345, 2.8), origin: [17.8, 8] },
  },
  transitions: {
    'pending>applied': { arrow: { span: 0.5, pop: 0.1 }, head: { delay: 0.2, span: 0.5, pop: 0.25 }, target: { delay: 0.4, span: 0.6, hop: 1.5 }, source: { delay: 0.5, span: 0.5 } },
    'applied>pending': { target: { span: 0.6 }, source: { delay: 0.2, span: 0.8 } },
  },
}));
