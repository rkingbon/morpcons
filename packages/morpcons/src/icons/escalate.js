/** @mc-source  Escalate: normal ↔ escalated — the arrow climbs from the bottom step to the top of the stairs and flashes there. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const climb = { x: -13.1, y: 10, escalated: { x: 0, y: 0 } };
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), opacity: 0, draw: 0, escalated: { opacity: 1, draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'escalate',
  title: 'Escalate',
  category: 'alerts',
  tier: 'paid',
  tags: ['escalate', 'escalation', 'raise', 'priority', 'support', 'urgent'],
  states: ['normal', 'escalated'],
  duration: 720,
  parts: {
    steps: { d: poly([2, 21], [9, 21], [9, 16], [14.5, 16], [14.5, 11], [22, 11]) },
    stem: { d: line(18.25, 9, 18.25, 3.2), origin: [18.25, 9], ...climb },
    tip: { d: poly([16.05, 5.4], [18.25, 3.2], [20.45, 5.4]), origin: [18.25, 9], ...climb },
    rayL: ray(14.6, 4.2, 13.4, 3.2),
    rayR: ray(21.9, 4.2, 22.6, 3.6),
  },
  loops: { escalated: (t) => { const o = { opacity: 0.4 + 0.6 * Math.abs(Math.cos(t / 260)) }; return { rayL: o, rayR: o }; } },
  timing: {
    stem: { span: 0.65, ease: 'outBack' },
    tip: { span: 0.65, ease: 'outBack' },
    rayL: { delay: 0.6, span: 0.4, ease: 'out' },
    rayR: { delay: 0.6, span: 0.4, ease: 'out' },
  },
  transitions: {
    'normal>escalated': { stem: { flash: 1 }, tip: { flash: 1, pop: 0.15 } },
    'escalated>normal': { rayL: { delay: 0, span: 0.3 }, rayR: { delay: 0, span: 0.3 } },
  },
}));
